-- CommIQ Database Initialization Script
-- This script creates the database and user if they don't exist

-- Create database
CREATE DATABASE IF NOT EXISTS commiq;

-- Connect to the new database
\c commiq

-- Create users table (will be auto-created by app, but safe to do here)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  firstName VARCHAR(255) NOT NULL,
  lastName VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  avatar TEXT,
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  clerkId VARCHAR(255) UNIQUE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  lastLogin TIMESTAMP WITH TIME ZONE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_clerkId ON users(clerkId);

-- Display confirmation
SELECT 'CommIQ Database Initialized Successfully!' as message;
