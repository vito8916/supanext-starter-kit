"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { forgotPasswordSchema, ForgotPasswordFormValues } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { forgotPasswordAction } from "../actions";
import { toast } from "sonner";
import { EmailCodeForm } from "./email-code-form";

export function ForgotPasswordForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
    const [codeSentTo, setCodeSentTo] = useState<string | null>(null);

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    async function onSubmit(data: ForgotPasswordFormValues) {
        try {
            const result = await forgotPasswordAction(data);

            if (result.error) {
                toast.error(result.error);
                return;
            }

            setCodeSentTo(data.email);
        } catch {
            toast.error("Something went wrong. Please try again.");
        }
    }

    if (codeSentTo) {
        return (
            <EmailCodeForm
                type="recovery"
                email={codeSentTo}
                destination="/update-password"
                onBack={() => setCodeSentTo(null)}
            />
        );
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Reset Your Password</CardTitle>
                    <CardDescription>
                        Enter your email and we&apos;ll send you a 6-digit code
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="m@example.com"
                                                disabled={form.formState.isSubmitting}
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    "Send code"
                                )}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
            <div className="text-center text-xs text-muted-foreground">
                You can also{" "}
                <Link href="/login" className="underline underline-offset-4 hover:text-primary">
                    sign in
                </Link>{" "}
                or{" "}
                <Link href="/sign-up" className="underline underline-offset-4 hover:text-primary">
                    sign up
                </Link>{" "}
                if you don&apos;t have an account.
            </div>
        </div>
    );
}
