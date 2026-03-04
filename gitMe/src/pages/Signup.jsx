import { useState } from "react";

const EyeIcon = ({ open }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    {open ? (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </>
    ) : (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
      </>
    )}
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

function PasswordStrength({ password }) {
  const checks = [
    { label: "At least 8 characters", pass: password.length >= 8 },
    { label: "Uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "Number", pass: /[0-9]/.test(password) },
    { label: "Special character", pass: /[^A-Za-z0-9]/.test(password) },
  ];

  const strength = checks.filter((c) => c.pass).length;
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["", "bg-red-400", "bg-amber-400", "bg-sky-400", "bg-emerald-400"];
  const strengthText = ["", "text-red-400", "text-amber-400", "text-sky-400", "text-emerald-400"];

  if (!password) return null;

  return (
    <div className="mt-3 space-y-2">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              i <= strength ? strengthColors[strength] : "bg-white/10"
            }`}
          />
        ))}
        <span className={`text-xs font-semibold ml-1 ${strengthText[strength]}`}>
          {strengthLabels[strength]}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1">
        {checks.map((check) => (
          <div
            key={check.label}
            className={`flex items-center gap-1.5 text-xs transition-colors duration-300 ${
              check.pass ? "text-emerald-400" : "text-white/30"
            }`}
          >
            <span className={`shrink-0 rounded-full p-0.5 ${check.pass ? "bg-emerald-400/20" : "bg-white/5"}`}>
              {check.pass ? <CheckIcon /> : <XIcon />}
            </span>
            {check.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function InputField({ label, id, type = "text", value, onChange, error, placeholder, suffix }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold tracking-widest uppercase text-white/40">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all duration-200
            focus:bg-white/8 focus:scale-[1.01]
            ${error
              ? "border-red-400/60 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
              : "border-white/10 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
            }`}
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1.5 animate-pulse">
          <span className="inline-block w-1 h-1 rounded-full bg-red-400 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

// the signup page
export default function SignupPage() {

     const handleSubmitData = async (e) => {
        e.preventDefault(); // prevent page refresh

        //checking password and confirmPassword
        if(password !== confirmPassword) {
            alert('passwords do not match!');
            return;
        }

        //sending a axios request to post the registration data
        try {
            const response = await axios.post('http://localhost:5000/api/user/signup', {
                firstname,
                secondname,
                email,
                password
            });

            if (response.status === 201) {
                alert(response.data.message);
                nav('/login');  
            } else {
                alert(response.data.message);
                throw new Error('An error occurred');
            }

        } catch (error) {
            console.log(error);
        }
    };

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.lastName.trim()) errs.lastName = "Last name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (!form.confirmPassword) errs.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
        <div className="text-center space-y-4 animate-pulse">
          <div className="w-20 h-20 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
            Account Created!
          </h2>
          <p className="text-white/40 text-sm">Welcome aboard, {form.firstName}.</p>
          <button
            onClick={() => { setSubmitted(false); setForm({ firstName:"",lastName:"",email:"",password:"",confirmPassword:"" }); }}
            className="mt-4 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors"
          >
            Back to Sign Up
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 relative overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-violet-900/5 rounded-full blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo / Brand */}
        <div className="mb-8 text-center">
        
          <h1 className="text-3xl font-extrabold text-white leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
            Create your account
          </h1>
        </div>

        {/* Card */}
        <div className="bg-white/4 border border-white/8 rounded-2xl p-8 shadow-2xl shadow-black/50 backdrop-blur-sm space-y-5">
          {/* Name row */}
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="First Name"
              id="firstName"
              value={form.firstName}
              onChange={set("firstName")}
              error={errors.firstName}
              placeholder="John"
            />
            <InputField
              label="Last Name"
              id="lastName"
              value={form.lastName}
              onChange={set("lastName")}
              error={errors.lastName}
              placeholder="Asamoah"
            />
          </div>

          <InputField
            label="Email Address"
            id="email"
            type="email"
            value={form.email}
            onChange={set("email")}
            error={errors.email}
            placeholder="asamoah@example.com"
          />

          {/* Password */}
          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-semibold tracking-widest uppercase text-white/40">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={set("password")}
                placeholder="Create a strong password"
                className={`w-full bg-white/5 border rounded-xl px-4 py-3 pr-11 text-white placeholder-white/20 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:scale-[1.01]
                  ${errors.password
                    ? "border-red-400/60 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
                    : "border-white/10 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                  }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-400 flex items-center gap-1.5">
                <span className="inline-block w-1 h-1 rounded-full bg-red-400 shrink-0" />
                {errors.password}
              </p>
            )}
            <PasswordStrength password={form.password} />
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label htmlFor="confirmPassword" className="block text-xs font-semibold tracking-widest uppercase text-white/40">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                value={form.confirmPassword}
                onChange={set("confirmPassword")}
                placeholder="Repeat your password"
                className={`w-full bg-white/5 border rounded-xl px-4 py-3 pr-11 text-white placeholder-white/20 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:scale-[1.01]
                  ${errors.confirmPassword
                    ? "border-red-400/60 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
                    : form.confirmPassword && form.password === form.confirmPassword
                    ? "border-emerald-400/50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    : "border-white/10 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                  }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
              >
                <EyeIcon open={showConfirm} />
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-400 flex items-center gap-1.5">
                <span className="inline-block w-1 h-1 rounded-full bg-red-400 shrink-0" />
                {errors.confirmPassword}
              </p>
            )}
            {!errors.confirmPassword && form.confirmPassword && form.password === form.confirmPassword && (
              <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                <span className="inline-block w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                Passwords match
              </p>
            )}
          </div>

          {/* Terms */}
          <p className="text-xs text-white/25 leading-relaxed">
            By creating an account, you agree to our{" "}
            <span className="text-violet-400 cursor-pointer hover:text-violet-300 transition-colors">Terms of Service</span>{" "}
            and{" "}
            <span className="text-violet-400 cursor-pointer hover:text-violet-300 transition-colors">Privacy Policy</span>.
          </p>

          {/* Submit */}
          <button
            onClick={handleSubmitData}
            className="w-full py-3.5 rounded-xl font-semibold text-sm text-white relative overflow-hidden group transition-all duration-300
              bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500
              shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.99]"
          >
            <span className="relative z-10 tracking-wide">Create Account</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Login link */}
        <div className="mt-6 text-center">
          <p className="text-white/30 text-sm">
            Already have an account?{" "}
            <button className="text-violet-400 font-semibold hover:text-violet-300 transition-colors hover:underline underline-offset-4">
              Log in →
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
