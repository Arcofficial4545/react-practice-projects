// // File: src/forms/NewsletterForm18.jsx
// import React, { useState } from "react";


// // very small helper for demo only
// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// const isEmail = (s) => !!s && /[^@]+@[^@]+\.[^@]+/.test(s);


// export default function NewsletterForm18() {
// const [email, setEmail] = useState("");
// const [message, setMessage] = useState("");
// const [ok, setOk] = useState(null); // null | true | false
// const [pending, setPending] = useState(false);


// async function handleSubmit(e) {
// e.preventDefault(); // stop full page reload


// // native constraint validation (required/type) runs before this
// if (!isEmail(email)) {
// setOk(false);
// setMessage("Invalid email. Please fix and resubmit.");
// return;
// }


// try {
// setPending(true);
// await sleep(900); // simulate API
// setOk(true);
// setMessage("Thanks! Check your inbox.");
// setEmail(""); // clear controlled input
// } catch (err) {
// setOk(false);
// setMessage("Server error. Try again.");
// } finally {
// setPending(false);
// }
// }


// return (
// <form onSubmit={handleSubmit} className="grid gap-2 max-w-sm">
// <label htmlFor="email18" className="text-sm font-medium">Email (React 18)</label>
// <input
// id="email18"
// name="email"
// type="email"
// required
// value={email}
// onChange={(e) => setEmail(e.target.value)}
// placeholder="you@example.com"
// className="border rounded p-2"
// />


// <button type="submit" disabled={pending} className="rounded px-3 py-2 border">
// {pending ? "Submitting…" : "Subscribe"}
// </button>


// {message ? (
// <p
// role="status"
// aria-live="polite"
// className={"text-sm mt-1 " + (ok ? "text-green-600" : "text-red-600")}
// >
// {message}
// </p>
// ) : null}
// </form>
// );
// }






// //                      React19stuff
// // File: src/forms/NewsletterForm19.jsx
// import React, { useEffect, useRef } from "react";
// import { useActionState } from "react";
// import { useFormStatus } from "react-dom";


// // demo helpers (keep local so file is standalone)
// const sleep19 = (ms) => new Promise((r) => setTimeout(r, ms));
// const isEmail19 = (s) => !!s && /[^@]+@[^@]+\.[^@]+/.test(s);


// function SubmitButton19() {
// const { pending } = useFormStatus();
// return (
// <button type="submit" disabled={pending} className="rounded px-3 py-2 border">
// {pending ? "Submitting…" : "Subscribe"}
// </button>
// );
// }


// async function subscribeAction19(prevState, formData) {
// const email = formData.get("email");


// // native constraint validation runs first; this is an extra guard
// if (!isEmail19(email)) {
// return { ok: false, message: "Invalid email. Please fix and resubmit." };
// }


// await sleep19(900); // simulate API
// return { ok: true, message: "Thanks! Check your inbox." };
// }


// export default function NewsletterForm19() {
// const [state, formAction] = useActionState(subscribeAction19, { ok: null, message: "" });


// // Guaranteed clear on success for uncontrolled input
// const formRef = useRef(null);
// useEffect(() => {
// if (state?.ok) formRef.current?.reset();
// }, [state?.ok]);


// return (
// <form ref={formRef} action={formAction} className="grid gap-2 max-w-sm">
// <label htmlFor="email19" className="text-sm font-medium">Email (React 19)</label>
// <input
// id="email19"
// name="email"
// type="email"
// required
// placeholder="you@example.com"
// className="border rounded p-2"
// />


// <SubmitButton19 />


// {state?.message ? (
// <p
// role="status"
// aria-live="polite"
// className={"text-sm mt-1 " + (state.ok ? "text-green-600" : "text-red-600")}
// >
// {state.message}
// </p>
// ) : null}
// </form>
// );
// }