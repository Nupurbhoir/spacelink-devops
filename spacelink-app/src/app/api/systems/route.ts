import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate system statuses
  const systems = [
    { id: 'thrusters', label: 'Main Thruster Array', status: 'Nominal', type: 'engine' },
    { id: 'lifesupport', label: 'Life Support Systems', status: 'Nominal', type: 'critical' },
    { id: 'comms', label: 'Deep Space Comms', status: 'Active', type: 'communication' },
    { id: 'nav', label: 'Navigation Matrix', status: 'Nominal', type: 'navigation' },
    { id: 'shields', label: 'Thermal Shields', status: 'Active', type: 'defense' },
    { id: 'power', label: 'Power Grid (Solar)', status: 'Optimal', type: 'power' },
  ];

  return NextResponse.json({ systems, timestamp: new Date().toISOString() });
}
