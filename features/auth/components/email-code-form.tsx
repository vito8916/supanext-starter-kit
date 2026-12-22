"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { forgotPasswordAction, resendVerificationCodeAction, verifyEmailCodeAction } from "../actions";
import { emailCodeSchema, type EmailCodeFormValues } from "../schemas";

const purposes = {
	email: {
		submitLabel: "Confirm email",
		help: "No email? Check your spam folder, or sign in if you already have an account.",
		sendCode: resendVerificationCodeAction,
	},
	recovery: {
		submitLabel: "Continue",
		help: "No email? Check your spam folder, and that you signed up with this address.",
		sendCode: forgotPasswordAction,
	},
};

export function EmailCodeForm({
	type,
	email,
	destination,
	onBack,
}: {
	type: EmailCodeFormValues["type"];
	email: string;
	destination: string;
	onBack: () => void;
}) {
	const { submitLabel, help, sendCode } = purposes[type];
	const router = useRouter();
	const [isResending, startResending] = useTransition();
	const form = useForm<EmailCodeFormValues>({
		resolver: zodResolver(emailCodeSchema),
		defaultValues: { type, email, code: "" },
	});
	const { isSubmitting } = form.formState;

	async function onSubmit(values: EmailCodeFormValues) {
		const result = await verifyEmailCodeAction(values);
		if (result.error) {
			form.setError("code", { message: result.error });
			return;
		}
		router.push(destination);
	}

	function resend() {
		startResending(async () => {
			const result = await sendCode({ email });
			if (result.error) {
				toast.error(result.error);
				return;
			}
			form.reset();
			toast.success("We sent you a new code");
		});
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-2xl">Check your email</CardTitle>
				<CardDescription>
					Enter the 6-digit code we sent to{" "}
					<span className="font-medium break-words text-foreground">{email}</span>.
				</CardDescription>
			</CardHeader>
			<CardContent className="grid gap-6">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
						<FormField
							control={form.control}
							name="code"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Verification code</FormLabel>
									<FormControl>
										<Input
											{...field}
											autoFocus
											autoComplete="one-time-code"
											inputMode="numeric"
											className="h-12 text-center font-mono text-xl tracking-[0.4em] md:text-xl"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button type="submit" className="w-full" disabled={isSubmitting}>
							{isSubmitting && <Loader2 className="animate-spin" />}
							{submitLabel}
						</Button>
					</form>
				</Form>
				<div className="space-y-3 text-center text-sm text-muted-foreground">
					<p>{help}</p>
					<div className="flex justify-center gap-4">
						<Button type="button" variant="link" className="h-auto p-0" disabled={isResending} onClick={resend}>
							Send a new code
						</Button>
						<Button type="button" variant="link" className="h-auto p-0" onClick={onBack}>
							Go back
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
