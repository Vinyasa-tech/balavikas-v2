
import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  UsersRound,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { login } from "@/services/authApi";
import schoolBuilding from "@/assets/school_building.jpg";
import schoolLogo from "@/assets/balavikasa_logo.jpg";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Alert,
  AlertDescription,
} from "@/components/ui/alert";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await login(formData);

      sessionStorage.setItem(
        "adminToken",
        response.data.token
      );

      sessionStorage.setItem(
        "adminName",
        response.data.admin.full_name
      );

      sessionStorage.setItem(
        "adminId",
        String(response.data.admin.id)
      );

      sessionStorage.setItem(
        "username",
        response.data.admin.username
      );

      navigate("/dashboard");
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <main className="min-h-screen w-full overflow-x-hidden bg-[#F0F6FF] p-0 sm:p-2 xl:p-4">
  <div className="grid min-h-screen w-full grid-cols-1 overflow-hidden bg-white xl:min-h-[calc(100vh-32px)] xl:grid-cols-[1.12fr_0.88fr] xl:rounded-2xl xl:shadow-xl">
            {/* LEFT: School branding and building image */}
     <section className="relative flex min-h-[260px] flex-col overflow-hidden bg-[#1D4785] text-white sm:min-h-[320px] xl:min-h-0">
      <img
  src={schoolBuilding}
  alt="Balavikasa English Medium School building"
  className="absolute inset-0 h-full w-full object-cover object-center"
/>

          {/* Image overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#073B7B]/90 via-[#073B7B]/35 to-[#082F65]/90" />

          {/* Branding */}
    <div className="relative z-10 flex items-center gap-2 px-3 pt-4 sm:gap-3 sm:px-6 sm:pt-5">
           <div className="h-11 w-11 shrink-0 rounded-full border-2 border-white/80 bg-white p-1 shadow-lg sm:h-16 sm:w-16">
                        <img
                src={schoolLogo}
                alt="Balavikasa school logo"
                className="h-full w-full rounded-full object-contain"
              />
            </div>

            <div className="min-w-0">
            <h1 className="text-base font-extrabold tracking-wide sm:text-2xl">
  BALAVIKASA
</h1>

<p className="text-[10px] font-bold tracking-wide sm:text-sm">
  ENGLISH MEDIUM SCHOOL
</p>

<p className="mt-1 text-[8px] font-medium text-blue-100 sm:text-[10px]">
  VIDYANAGAR PERAJE, MANI, BANTWAL T.Q.-D.K
</p>

              <div className="mt-3 h-[3px] w-10 rounded-full bg-[#00A0E3]" />
            </div>
          </div>

          {/* Welcome message */}
         <div className="relative z-10 mt-5 px-4 sm:mt-8 sm:px-7 xl:mt-10 xl:px-10">
  <h2 className="max-w-xl text-xl font-extrabold leading-tight sm:text-3xl">
    Nurturing{" "}
    <span className="text-sky-300">Young Minds</span>
    <br />
    for a Brighter Tomorrow
  </h2>

  <p className="mt-2 text-[10px] font-medium tracking-[0.15em] text-blue-50 sm:mt-4 sm:text-sm">
    LEARN <span className="px-1 sm:px-2">•</span>
    GROW <span className="px-1 sm:px-2">•</span>
    ACHIEVE
  </p>
</div>

          {/* Bottom features */}
         <div className="relative z-10 mt-auto grid grid-cols-3 gap-1 px-3 pb-4 pt-6 sm:gap-2 sm:px-6 sm:pb-7 sm:pt-10 xl:px-10">
            <div className="flex flex-col items-center gap-2 border-r border-white/40 px-1 text-center">
              <BookOpen className="h-7 w-7" />
              <p className="text-xs font-semibold sm:text-sm">
                Quality
                <br />
                Education
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 border-r border-white/40 px-1 text-center">
              <UsersRound className="h-7 w-7" />
              <p className="text-xs font-semibold sm:text-sm">
                Experienced
                <br />
                Faculty
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 px-1 text-center">
              <TrendingUp className="h-7 w-7" />
              <p className="text-xs font-semibold sm:text-sm">
                Better
                <br />
                Future
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT: Login panel */}
  <section className="relative flex w-full min-w-0 items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#F5FAFF] to-[#DDEEFF] px-3 py-5 sm:px-5 sm:py-7 xl:px-8 xl:py-6">
                    {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[35px] border-[#00A0E3]/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#00A0E3]/10 blur-2xl" />

        <Card className="relative z-10 mx-auto w-full max-w-md min-w-0 border border-white/80 bg-white/95 shadow-[0_18px_60px_rgba(29,71,133,0.13)]">
  <CardHeader className="flex flex-col items-center space-y-2 px-4 pb-3 pt-1 text-center sm:px-5 sm:pt-3">

  {/* Centered school logo */}
  <div className="flex w-full -mt-1 justify-center">
    <img
      src={schoolLogo}
      alt="Balavikasa English Medium School logo"
      className="mx-auto block h-14 w-14 object-contain sm:h-[72px] sm:w-[72px]"
    />
  </div>


  {/* School name */}
  <div className="w-full text-center">
    <CardTitle className="text-xl font-extrabold tracking-wide text-[#1D4785] sm:text-2xl">
      BALAVIKASA
    </CardTitle>

    <p className="mt-1 text-[10px] font-bold tracking-wider text-[#1D4785]">
      ENGLISH MEDIUM SCHOOL
    </p>

    <p className="mt-1 text-[9px] text-slate-500">
      VIDYANAGAR PERAJE, MANI, BANTWAL T.Q.-D.K
    </p>
  </div>

  {/* Centered blue divider */}
  <div className="mx-auto h-[3px] w-10 rounded-full bg-[#00A0E3]" />

  {/* Welcome heading */}
  <div className="w-full pt-2 text-center">
    <h2 className="text-2xl font-extrabold text-[#102C60] sm:text-3xl">
      Welcome Back
    </h2>

    <CardDescription className="mt-1 text-sm text-slate-500">
      Login to access your account
    </CardDescription>
  </div>

</CardHeader>
<CardContent className="px-4 pb-5 sm:px-6">
  <form onSubmit={handleLogin} className="space-y-3">
                {/* Username */}
                <div className="space-y-2">
                  <Label
                    htmlFor="username"
                    className="text-sm font-semibold text-[#102C60]"
                  >
                    Username
                  </Label>

                  <div className="relative">
                    <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D4785]/60" />

                    <Input
                      id="username"
                      name="username"
                      autoComplete="username"
                      placeholder="Enter username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                       className="h-10 border-slate-200 bg-white pl-10 pr-11
    !text-[#102C60] placeholder:!text-slate-400
    caret-[#1D4785]
    focus-visible:border-[#00A0E3]
    focus-visible:ring-[#00A0E3]/20"          />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-sm font-semibold text-[#102C60]"
                  >
                    Password
                  </Label>

                  <div className="relative">
                    <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D4785]/60" />

                 <Input
  id="password"
  type={showPassword ? "text" : "password"}
  name="password"
  autoComplete="current-password"
  placeholder="Enter password"
  value={formData.password}
  onChange={handleChange}
  required
  className="h-10 border-slate-200 bg-white pl-10 pr-11
    !text-[#102C60] placeholder:!text-slate-400
    caret-[#1D4785]
    focus-visible:border-[#00A0E3]
    focus-visible:ring-[#00A0E3]/20"
/>

                    <button
                      type="button"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#1D4785]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error message */}
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Login button: school theme */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 w-full rounded-lg bg-[#1D4785] text-sm font-bold text-white shadow-md transition duration-200 hover:bg-[#16396D] hover:shadow-lg disabled:opacity-60"
                >
                  {loading ? (
                    "Logging in..."
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Login
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </Button>
              </form>

              {/* Security information */}
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-[#1D4785]" />
                <span>Your data is secure with us.</span>
              </div>

            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
};

export default Login;