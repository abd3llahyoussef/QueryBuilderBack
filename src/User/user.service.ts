import { Injectable } from '@nestjs/common';
import type { Request, Response } from 'express';
import { PrismaService } from 'src/prisma.service';
import { user } from 'generated/prisma/client';
import { User } from './user.interface';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  //register
  async register(req: Request) {
    const { username, email, password } = req.body as User;
    if (!username || !email || !password) {
      return { error: 'Missing required fields' };
    }

    const hashedPassword: string = await bcrypt.hash(
      password,
      parseInt(process.env.SALTROUNDS || '10'),
    );

    try {
      const user: user = await this.prisma.user.create({
        data: {
          username,
          email,
          password: hashedPassword,
        },
      });
      return user;
    } catch (error: unknown) {
      return {
        'Error creating user':
          error instanceof Error ? error.message : String(error),
      };
    }
  }

  //login
  async login(req: Request, res: Response) {
    const { email, password } = req.body as User;
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
      const user: user | null = await this.prisma.user.findUnique({
        where: { email },
      });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      const isPasswordMatched: boolean = await bcrypt.compare(
        password,
        user.password,
      );
      if (!isPasswordMatched) {
        return res.status(401).json({ error: 'Invalid Password' });
      }
      const token: string = this.jwtService.sign(
        { userId: user.id, email: user.email },
        { secret: process.env.JWT_SECRET, expiresIn: '1h' },
      );
      return res.json({ user, token });
    } catch (error: unknown) {
      return res.status(500).json({
        'Error logging in':
          error instanceof Error ? error.message : String(error),
      });
    }
  }
}
