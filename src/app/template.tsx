// Re-mounts on every navigation: a short fade makes page changes feel continuous.
// The top padding clears the fixed navbar and keeps the segment's top at y=0 for scroll restoration.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter pt-[68px]">{children}</div>;
}
