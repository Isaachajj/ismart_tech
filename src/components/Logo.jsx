// Official logo, untouched. Only the empty white margins of the image are cropped by CSS.
export default function Logo({ className = '' }) {
  return (
    <span className={`logo-crop ${className}`}><img src="/logo.png" alt="iSmart IT Solutions logo" /></span>
  );
}
