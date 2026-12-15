'use client';

import * as z from 'zod';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthDivider, GoogleIcon } from '@/components/auth/AuthShell';
import getErrorMessage from '@/lib/getErrorMessage';
import SignInError from '@/components/SignInError';

const SignInFormSchema = z.object({
    email: z.string().email('Enter a valid email address.'),
    password: z.string().min(1, 'Enter your password.'),
});

type Values = z.infer<typeof SignInFormSchema>;

const defaultValues: Values = { email: '', password: '' };

const SignInForm = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<Values>({
        defaultValues,
        resolver: zodResolver(SignInFormSchema),
    });

    const onSubmit = async (values: Values) => {
        try {
            setIsLoading(true);
            const response = await signIn('credentials', {
                ...values,
                redirect: false,
            });
            if (response?.error) {
                form.setError('password', {
                    message:
                        "That email and password don't match. Try again or continue with Google.",
                });
                return;
            }
            router.replace('/jobs');
            router.refresh();
        } catch (error) {
            form.setError('root', { message: getErrorMessage(error) });
        } finally {
            setIsLoading(false);
        }
    };

    const signInWithGoogle = () => signIn('google', { callbackUrl: '/jobs' });

    return (
        <Form {...form}>
            <form
                noValidate
                className='flex flex-col gap-[18px]'
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <div>
                    <h1 className='text-2xl font-bold tracking-[-0.02em] lg:text-[30px] lg:leading-[1.2]'>
                        Welcome back
                    </h1>
                    <p className='mt-1.5 text-[15px] text-ink-muted'>
                        Sign in to pick up where you left off.
                    </p>
                </div>
                <SignInError error={searchParams.get('error')} />
                <Button
                    variant='outline'
                    type='button'
                    className='h-[46px] gap-2.5 sm:h-11'
                    onClick={signInWithGoogle}
                >
                    <GoogleIcon />
                    Continue with Google
                </Button>
                <AuthDivider />
                <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input
                                    type='email'
                                    autoComplete='email'
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name='password'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <Input
                                    type='password'
                                    autoComplete='current-password'
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                {form.formState.errors.root && (
                    <p role='alert' className='text-[13px] text-danger'>
                        {form.formState.errors.root.message}
                    </p>
                )}
                <Button
                    disabled={isLoading}
                    type='submit'
                    className='mt-1 h-12 text-base sm:h-11 sm:text-[15px]'
                >
                    {isLoading ? 'Signing in…' : 'Sign in'}
                </Button>
                <p className='text-center text-sm text-ink-muted'>
                    New to Pasok?{' '}
                    <Link
                        href='/sign-up'
                        className='font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        Create an account
                    </Link>
                </p>
            </form>
        </Form>
    );
};

export default SignInForm;
