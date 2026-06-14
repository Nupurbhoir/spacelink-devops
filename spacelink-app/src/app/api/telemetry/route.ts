import { NextResponse } from 'next/server';

// In a real app, this would fetch from a database or message queue (like Kafka)
export async function GET() {
  // Generate slightly randomized realistic telemetry data
  const data = {
    velocity: 28000 + (Math.random() * 50 - 25), // km/h
    temperature: -150 + (Math.random() * 2 - 1), // Celsius
    fuel: 85 - (Math.random() * 0.05), // Percentage
    signal: Math.min(100, Math.max(0, 99 + (Math.random() * 2 - 1))), // Percentage
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(data);
}
