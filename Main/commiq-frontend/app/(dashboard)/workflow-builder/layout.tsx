/**
 * Workflow Builder Layout
 * =======================
 * Override the dashboard layout to remove PageNavbar and Breadcrumbs
 * for a cleaner, full-screen workflow builder experience.
 */

export default function WorkflowBuilderLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
