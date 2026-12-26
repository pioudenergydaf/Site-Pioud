import { choices } from "@/lib/preferences";
import { siteConfig } from "@/lib/site-data";

type Choice = keyof typeof choices;

export function Preferences({ values, onChange }: {
  values?: Record<Choice, boolean>;
  onChange?: (key: Choice, value: boolean) => void;
}) {
  return (
    <fieldset className="my-5 space-y-3 rounded-xl border border-ink/10 bg-white p-4 text-sm text-ink">
      <legend className="px-2 font-semibold">Mes préférences (facultatif)</legend>
      {(Object.keys(choices) as Choice[]).map(key => (
        <label key={key} className="flex items-start gap-3">
          <input type="checkbox" name={key} value="yes" checked={values?.[key]}
            onChange={event => onChange?.(key, event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-emerald-700" />
          <span>{choices[key]}</span>
        </label>
      ))}
      <p className="text-xs leading-relaxed">Ces choix sont indépendants de votre demande et ne concernent aucune offre commerciale.
        Pour les modifier ou vous désinscrire, écrivez à <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        {" "}<a className="underline" href="/politique-confidentialite" target="_blank" rel="noopener noreferrer">Confidentialité</a>
      </p>
    </fieldset>
  );
}
