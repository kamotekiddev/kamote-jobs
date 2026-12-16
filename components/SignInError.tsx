import { AlertCircle } from 'lucide-react';

const errors: Record<string, string> = {
    Signin: 'Try signing in with a different account.',
    OAuthSignin: 'Try signing in with a different account.',
    OAuthCallback: 'Try signing in with a different account.',
    OAuthCreateAccount: 'Try signing in with a different account.',
    EmailCreateAccount: 'Try signing in with a different account.',
    Callback: 'Try signing in with a different account.',
    OAuthAccountNotLinked:
        'This email already has an account. Sign in the way you did the first time.',
    EmailSignin: 'Check your email address.',
    CredentialsSignin:
        "That email and password don't match. Try again or continue with Google.",
    default: "We couldn't sign you in. Try again.",
};

interface Props {
    error?: string | null;
}

const SignInError = ({ error }: Props) => {
    if (!error) return null;

    return (
        <p
            role='alert'
            className='flex items-start gap-2.5 rounded-lg border border-danger-edge/30 bg-danger-tint/60 px-3.5 py-3 text-sm text-status-rejected-fg'
        >
            <AlertCircle className='mt-0.5 h-4 w-4 shrink-0' aria-hidden='true' />
            {errors[error] ?? errors.default}
        </p>
    );
};

export default SignInError;
