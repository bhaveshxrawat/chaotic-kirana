const Component = (props: React.SVGProps<SVGSVGElement>) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		viewBox="0 0 24 24"
		{...props}
	>
		<title>Refresh Icon</title>
		<g
			xmlns="http://www.w3.org/2000/svg"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
		>
			<path d="m22 12-3 3-3-3" />
			<path d="M11 20a8 8 0 1 1 8-8v2" />
		</g>
	</svg>
);
export default Component;
