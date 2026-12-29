import Script from "next/script";

/** Microsoft Clarity heatmaps. Loads only where CLARITY_PROJECT_ID is set, and never sets cookies. */
export function Clarity() {
  const id = process.env.CLARITY_PROJECT_ID;
  if (!id) return null;

  return (
    <>
      {/* Queued before the tag loads, so consent is already refused when it starts. */}
      <Script id="clarity-consent">
        {`window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});`}
      </Script>
      <Script src={`https://www.clarity.ms/tag/${encodeURIComponent(id)}`} />
    </>
  );
}
