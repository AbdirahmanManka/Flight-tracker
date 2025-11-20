import { NextResponse } from 'next/server';

const MOCK_FLIGHTS = [
    {
        flightNumber: 'AA123',
        startTime: '2023-11-20T08:00:00',
        endTime: '2023-11-20T11:00:00',
        startLocation: 'New York (JFK)',
        endLocation: 'Los Angeles (LAX)',
        timeZone: 'EST/PST',
    },
    {
        flightNumber: 'BA456',
        startTime: '2023-11-21T14:00:00',
        endTime: '2023-11-22T06:00:00',
        startLocation: 'London (LHR)',
        endLocation: 'Tokyo (HND)',
        timeZone: 'GMT/JST',
    },
    {
        flightNumber: 'DL789',
        startTime: '2023-11-22T09:30:00',
        endTime: '2023-11-22T12:45:00',
        startLocation: 'Atlanta (ATL)',
        endLocation: 'Chicago (ORD)',
        timeZone: 'EST/CST',
    },
];

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('flightNumber');

    if (query) {
        const flight = MOCK_FLIGHTS.find(
            (f) => f.flightNumber.toLowerCase() === query.toLowerCase()
        );
        return NextResponse.json(flight ? [flight] : []);
    }

    return NextResponse.json(MOCK_FLIGHTS);
}
