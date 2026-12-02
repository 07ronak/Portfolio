interface SectionHeadingProps {
  title: string;
  /** Wrapper classes; the default matches most sections. */
  className?: string;
}

/** Section title centered between two horizontal rules. */
const SectionHeading = ({
  title,
  className = "flex items-center justify-center mt-12 w-full mb-8",
}: SectionHeadingProps) => (
  <div className={className}>
    <hr className="grow border-gray-300 dark:border-gray-700" />
    <h2 className="px-6 font-heading text-2xl font-bold tracking-tight text-gray-800 dark:text-gray-100">
      {title}
    </h2>
    <hr className="grow border-gray-300 dark:border-gray-700" />
  </div>
);

export default SectionHeading;
