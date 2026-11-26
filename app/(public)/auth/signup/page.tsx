import { RegisterForm } from "@/components/register-form";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function SignUpPage() {
    const signUpMode = env.SIGNUP_MODE;

    return <RegisterForm signUpMode={signUpMode} />;
}
