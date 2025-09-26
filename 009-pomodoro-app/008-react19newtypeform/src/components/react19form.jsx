import { useActionState } from "react";
import { useFormStatus } from "react-dom";

// Ye function form submit par chalega instrd onf handle submit in the old react yad hai na 
async function subscribeAction(prevState, formData) {
  const email = formData.get("email");

  const valid = !!email && /^[^@]+@[^@]+\.[^@]+$/.test(email);  // Basic validation
  if (!valid) {
    return { ok: false, message: "Sahi email likho." };
  }

  // Fake API call (server jaisa delay)
  await new Promise((r) => setTimeout(r, 900));

  // Success response
  return { ok: true, message: "Shukriya! Inbox check karo." };
}



// Form ke andar ka button jo loading status jaane
function SubmitButton() {
  const { pending } = useFormStatus(); // pending == true jab submit ho raha ho
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Wait krlo..." : "Subscribe"}
    </button>
  );
}

export default function React19form() {
  // useActionState: [state, formAction, isPending]
  const [state, formAction] = useActionState(subscribeAction, {
    ok: null,
    message: "",
  });

  return (
    <main style={{ maxWidth: 420,  fontFamily: "sans-serif" ,
     }}>
      <h1>Newsletter</h1>
      <p style={{ color: "#555" }}>Get tips in your inbox.</p>

      {/* IMPORTANT: yahan onSubmit nahi, balki action use kar rahe */}
      <form action={formAction} style={{ display: "grid", gap: 12 }}>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          // uncontrolled input => success pe auto-reset
        />

        <SubmitButton />

        {/* Error/Success message */}
        {state?.message ? (
          <p
            role="status"
            aria-live="polite"
            style={{ color: state.ok ? "green" : "crimson", marginTop: 8 }}
          >
            {state.message}
          </p>
        ) : null}
      </form>
    </main>
  );
}














// 🔌 Wiring mentally (without code)

// <form action={formAction}> set karo.

// useActionState: action function likho jo { ok, message } return kare; ye hi state banega.

// useFormStatus: form ke andar waala button pending read karke disable/label swap kare.

// A11y: message ko role="status" aria-live="polite" me dikhao (announce ho).

// Reset (zarurat par): success ke baad form tum clear karte ho (e.g., form.reset() conceptually).

// 🚫 Common mistakes (aur unka seedha fix)

// Button form ke bahar → useFormStatus ko pending nahi milega.
// Fix: Button ko form subtree me rakho.

// Kabhi { ok, message }, kabhi kuch aur → UI conditionals toot jayenge.
// Fix: Hamesha same shape return karo (e.g., { ok, message }).

// Sirf rang se meaning dena (green/red) → a11y toot jata.
// Fix: Text + live region.

// Reset auto samajhna → field clear nahi hoti apne aap.
// Fix: Success par tum reset trigger karte ho (simple step).

// 🧭 Decision mini-tree

// “Mujhe loading ki light chahiye?” → useFormStatus

// “Mujhe submit ke badlae ka natija chahiye?” → useActionState

// “Mujhe dono chahiye?” → Dono use karo (common combo).

// “Mujhe sirf chhota simple form banana hai?” → Yehi do kaafi.

// “Form bohat complex hai (arrays, masks, 30+ fields)?” → Consider React Hook Form ad