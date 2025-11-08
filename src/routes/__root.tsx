import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { getCookie } from "@tanstack/react-start/server";
import { cookieName } from "@/constants";
import { usernameHash } from "@/services/username";
import Header from "../components/Header";
import { ThemeProvider } from "../context/ThemeContext";
import ConvexProvider from "../integrations/convex/provider";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import appCss from "../styles.css?url";

interface MyRouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	beforeLoad: () => {
		const cookie = getCookie(cookieName);
		if (!cookie) {
			usernameHash();
		}
	},
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "chaotic kirana",
				description: "where the only constant is choas",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),

	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				<ThemeProvider>
					<ConvexProvider>
						<div className="grid grid-rows-[auto_1fr] max-w-5xl mx-auto box-content px-3 py-5 md:py-8 gap-6">
							<Header />
							{children}
							<TanStackDevtools
								config={{
									position: "bottom-right",
								}}
								plugins={[
									{
										name: "Tanstack Router",
										render: <TanStackRouterDevtoolsPanel />,
									},
									TanStackQueryDevtools,
								]}
							/>
						</div>
					</ConvexProvider>
				</ThemeProvider>
				<Scripts />
			</body>
		</html>
	);
}
