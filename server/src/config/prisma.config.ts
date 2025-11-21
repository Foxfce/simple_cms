import { PrismaClient } from "../generated/client";
import dotevn from 'dotenv';

dotevn.config();

const prisma = new PrismaClient();

export default prisma;