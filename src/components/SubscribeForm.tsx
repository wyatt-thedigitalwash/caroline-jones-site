import RivetSignup from "@/components/rivet/RivetSignup";
import { RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

// Footer signup: the Rivet fan signup widget (managed in the Rivet dashboard),
// restyled to the original footer form by src/components/rivet/rivetTheme.ts.
// Rivet serves the consent fine print (TCPA disclosure and policy links)
// itself; it is never hidden or reworded here. The footer has no heading over
// the form, so Rivet's title stays hidden too.
export const RIVET_SIGNUP_WIDGET_ID = "3c738746-84ee-4f40-9647-16f485bf31ee";

export default function SubscribeForm() {
  return (
    <RivetSignup
      widgetId={RIVET_SIGNUP_WIDGET_ID}
      theme={RIVET_THEME_CSS}
      labels="sr-only"
      header="hidden"
      placeholders={{
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email",
        phone: "555-555-5555",
        zip: "Zip Code",
        country: "Country",
      }}
      requiredMark="*"
      loadingClassName="min-h-[620px] md:min-h-[360px]"
      fallbackClassName="text-center font-[family-name:var(--font-body)] text-sm text-[#DDE2CD]/70 py-4"
    />
  );
}
