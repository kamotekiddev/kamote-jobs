import { NextResponse } from 'next/server';

/**
 * The 500 response for a failed API route. The real error goes to the server
 * log; the client only gets a generic message, since Prisma and driver errors
 * can carry query and connection details.
 */
const serverError = (error: unknown) => {
    console.error(error);
    return NextResponse.json(
        { message: 'Something went wrong' },
        { status: 500 }
    );
};

export default serverError;
