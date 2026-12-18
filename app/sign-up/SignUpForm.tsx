'use client';

import * as z from 'zod';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAxiosError } from 'axios';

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
import useRegisterUser from '@/hooks/useRegisterUser';

const SignUpFormSchema = z
    .object({
        name: z.string().trim().min(1, 'Enter your full name.'),
        email: z.string().email('Enter a valid email address.'),
        password: z.string().min(1, 'Choose a password.'),
        confirmPassword: z.string().min(1, 'Type your password again.'),
    })
    .superRefine(({ confirmPassword, password }, ctx) => {
        if (confirmPassword !== password)
            ctx.addIssue({
                code: 'custom',
                message: "Passwords don't match.",
                path: ['confirmPassword'],
            });
    });

type Values = z.infer<typeof SignUpFormSchema>;

const defaultValues: Values = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
};

const SignUpForm = () => {
    const [isSigningIn, setIsSigningIn] = useState(false);
    const router = useRouter();
    const registerUser = useRegisterUser<Values>();

    const form = useForm<Values>({
        defaultValues,
        resolver: zodResolver(SignUpFormSchema),
    });

    const onSubmit = async (values: Values) => {
        try {
            await registerUser.mutateAsync(values);
        } catch (err) {
            const serverMessage =
                isAxiosError<{ message: string }>(err) &&
                err.response?.data.message;
            const message = /taken/i.test(serverMessage || '')
                ? 'An account with this email already exists. Sign in instead.'
                : serverMessage ||
                  "We couldn't create your account. Try again.";
            form.setError('email', { message });
            return;
        }

        setIsSigningIn(true);
        const result = await signIn('credentials', {
            email: values.email,
            password: values.password,
            redirect: false,
        });
        setIsSigningIn(false);

        if (result?.error) {
            form.setError('root', {
                message:
                    'Your account is ready, but signing in failed. Sign in to continue.',
            });
            return;
        }
        router.replace('/role-selection');
        router.refresh();
    };

    const isBusy = registerUser.isLoading || isSigningIn;

    return (
        <Form {...form}>
            <form
                noValidate
                className='flex flex-col gap-4'
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <div>
                    <h1 className='text-2xl font-bold tracking-[-0.02em] lg:text-[30px] lg:leading-[1.2]'>
                        Create your account
                    </h1>
                    <p className='mt-1.5 text-[15px] text-ink-muted'>
                        <span className='lg:hidden'>
                            Step 1 of 2 · next you choose your role.
                        </span>
                        <span className='hidden lg:inline'>
                            Free for jobseekers and recruiters.
                        </span>
                    </p>
                </div>
                <Button
                    variant='outline'
                    type='button'
                    className='h-[46px] gap-2.5 sm:h-11'
                    onClick={() =>
                        signIn('google', { callbackUrl: '/role-selection' })
                    }
                >
                    <GoogleIcon />
                    Sign up with Google
                </Button>
                <AuthDivider />
                <FormField
                    control={form.control}
                    name='name'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full name</FormLabel>
                            <FormControl>
                                <Input autoComplete='name' {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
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
                <div className='grid gap-4 sm:grid-cols-2 sm:gap-3'>
                    <FormField
                        control={form.control}
                        name='password'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input
                                        type='password'
                                        autoComplete='new-password'
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name='confirmPassword'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Confirm password</FormLabel>
                                <FormControl>
                                    <Input
                                        type='password'
                                        autoComplete='new-password'
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                {form.formState.errors.root && (
                    <p role='alert' className='text-[13px] text-danger'>
                        {form.formState.errors.root.message}
                    </p>
                )}
                <Button
                    disabled={isBusy}
                    type='submit'
                    className='mt-1 h-12 text-base sm:h-11 sm:text-[15px]'
                >
                    {registerUser.isLoading
                        ? 'Creating your account…'
                        : isSigningIn
                        ? 'Signing you in…'
                        : 'Create account'}
                </Button>
                <p className='text-center text-sm text-ink-muted'>
                    Already have an account?{' '}
                    <Link
                        href='/sign-in'
                        className='font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        Sign in
                    </Link>
                </p>
                <p className='text-center text-xs text-ink-subtle'>
                    By creating an account you agree to the{' '}
                    <Link
                        href='/privacy'
                        className='font-semibold text-ink-muted underline hover:text-ink'
                    >
                        privacy policy
                    </Link>
                    .
                </p>
            </form>
        </Form>
    );
};

export default SignUpForm;
