
import { useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast.ts";
import {
  Star,
  CheckCircle,
  Loader2,
  ClipboardList,
  UserRound,
  Mail,
  PencilLine,
  Send,
  RotateCcw,
  MessageSquare,
  Check,
} from "lucide-react";
import { saveFeedback } from "@/services/feedbackApi";

export default function FeedbackPage() {
  const { toast } = useToast();

  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      message: "",
    });
    setRating(0);
  };

  const handleSubmit = async () => {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim() ||
      rating === 0
    ) {
      toast({
        title: "Required fields missing",
        description: "Please complete all required fields and select a rating.",
        duration: 3000,
      });
      return;
    }

    try {
      setLoading(true);

      await saveFeedback({
        name: form.name,
        email: form.email,
        rating,
        message: form.message,
      });

      setSubmitted(true);
      handleReset();

      toast({
        title: "Feedback Submitted!",
        description: "Thank you! Your feedback helps us improve.",
        duration: 3000,
      });
    } catch (error) {
      console.error(error);

      toast({
        title: "Submission Failed",
        description: "Unable to submit feedback. Please try again.",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#EAF4FF] via-white to-[#F0F8FF] px-2 py-4 sm:px-6 sm:py-10 lg:px-10">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr]"
      >

        {/* LEFT ILLUSTRATION PANEL */}
        <div className="relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-[#00A0E3]/10 bg-gradient-to-br from-[#EAF4FF] via-[#E1F1FF] to-[#D4EBFF] p-4 shadow-sm sm:min-h-[320px] sm:rounded-3xl sm:p-6 lg:min-h-[570px] lg:p-7">

          {/* DECORATIVE CIRCLES */}
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/40" />
          <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#00A0E3]/10" />

          {/* SMALL HEADING */}
          <div className="relative z-10 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#204B86] text-white shadow-md">
              <MessageSquare className="h-5 w-5" />
            </div>

            <span className="text-sm font-bold tracking-wide text-[#204B86]">
              STUDENT VOICE
            </span>
          </div>

          {/* MAIN MESSAGE */}
          <div className="relative z-10 mt-5 text-center sm:mt-8 lg:mt-12">
            <h2 className="text-2xl font-extrabold leading-tight text-[#204B86] sm:text-4xl">
              Your Opinion
              <span className="block text-[#00A0E3]">
                Matters
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-[220px] text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
              Every suggestion helps us create a better learning experience.
            </p>
          </div>

          {/* RATING ILLUSTRATION */}
          <div className="relative z-10 mx-auto mt-6 w-full max-w-[190px] sm:mt-8 sm:max-w-[210px]">
            <div className="relative rounded-2xl border-2 border-[#204B86] bg-white p-3 shadow-md sm:p-4">
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400 sm:h-6 sm:w-6"
                  />
                ))}
              </div>

              <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-[#00A0E3]" />
            </div>

            <div className="absolute -bottom-5 left-5 flex h-10 w-20 items-center justify-center rounded-xl bg-[#00A0E3] text-white shadow-md sm:h-12 sm:w-24">
              <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>

          {/* CHECKLIST ILLUSTRATION */}
          <div className="relative z-10 mx-auto mt-9 flex h-28 w-32 items-center justify-center rounded-2xl border-[3px] border-[#204B86] bg-white shadow-md sm:mt-14 sm:h-32 sm:w-36 lg:mt-16">
            <div className="absolute -top-3 flex h-6 w-10 items-center justify-center rounded-full bg-[#204B86]">
              <span className="h-2 w-2 rounded-full bg-white" />
            </div>

            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded border-2 border-[#00A0E3] text-[#00A0E3]">
                    <Check className="h-3 w-3" />
                  </div>

                  <div className="h-2 w-12 rounded-full bg-[#DCEEFF]" />
                </div>
              ))}
            </div>

            <PencilLine className="absolute -bottom-2 -right-5 h-10 w-10 rotate-[-35deg] fill-[#00A0E3] text-[#204B86] sm:h-12 sm:w-12" />
          </div>

          {/* BOTTOM DECORATIVE WAVE */}
          <div className="absolute bottom-0 left-0 h-12 w-full overflow-hidden">
            <div className="absolute -bottom-8 -left-5 h-16 w-[115%] -rotate-6 rounded-[50%] bg-[#00A0E3]" />
            <div className="absolute -bottom-11 -left-5 h-16 w-[115%] rotate-6 rounded-[50%] bg-[#204B86]" />
          </div>
        </div>

        {/* RIGHT FEEDBACK FORM */}
        <Card className="min-w-0 overflow-hidden rounded-2xl border border-[#00A0E3]/15 bg-white shadow-[0_10px_30px_rgba(32,75,134,0.10)] sm:rounded-3xl">
          <CardContent className="min-w-0 p-3.5 sm:p-6 md:p-9 lg:p-10">

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[350px] flex-col items-center justify-center text-center sm:min-h-[420px]"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF4FF]">
                  <CheckCircle className="h-12 w-12 text-green-500" />
                </div>

                <h2 className="mt-5 text-2xl font-bold text-[#204B86] sm:text-3xl">
                  Thank You!
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  Your feedback has been submitted successfully. We appreciate
                  your valuable suggestions.
                </p>

                <Button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 w-full bg-[#204B86] hover:bg-[#163967] sm:w-auto"
                >
                  Submit Another Feedback
                </Button>
              </motion.div>
            ) : (
              <>
                {/* FORM HEADING */}
                <div className="mb-5 flex items-center gap-2.5 border-b border-[#00A0E3]/15 pb-4 sm:mb-7 sm:gap-3 sm:pb-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#204B86] text-white shadow-md sm:h-11 sm:w-11">
                    <ClipboardList className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  <div className="min-w-0">
                    <h1 className="text-xl font-extrabold text-[#204B86] sm:text-3xl">
                      Feedback Form
                    </h1>

                    <div className="mt-1.5 h-1 w-16 rounded-full bg-[#00A0E3]" />
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6">

                  {/* NAME AND EMAIL */}
                  <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                    {/* NAME */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-bold text-[#204B86]">
                        Full Name <span className="text-red-500">*</span>
                      </label>

                      <div className="relative">
                        <UserRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <Input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="h-11 w-full rounded-xl border-[#C9D8EB] bg-white pl-11 text-sm text-[#204B86] placeholder:text-slate-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/20 sm:h-12"
                        />
                      </div>
                    </div>

                    {/* EMAIL */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-bold text-[#204B86]">
                        Email <span className="text-red-500">*</span>
                      </label>

                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <Input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className="h-11 w-full rounded-xl border-[#C9D8EB] bg-white pl-11 text-sm text-[#204B86] placeholder:text-slate-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/20 sm:h-12"
                        />
                      </div>
                    </div>
                  </div>

                  {/* RATING */}
                  <div>
                    <label className="mb-3 block text-sm font-bold text-[#204B86]">
                      Rating <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center gap-2 sm:gap-2.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`Rate ${star} out of 5`}
                          aria-pressed={star === rating}
                          onClick={() => setRating(star)}
                          className="rounded-md transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0E3]"
                        >
                          <Star
                            className={`h-7 w-7 sm:h-8 sm:w-8 ${
                              star <= rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-slate-400"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      {rating === 0
                        ? "Select your rating"
                        : `${rating} out of 5 stars selected`}
                    </p>
                  </div>

                  {/* FEEDBACK MESSAGE */}
                  <div className="min-w-0">
                    <label className="mb-2 block text-sm font-bold text-[#204B86]">
                      Your Feedback <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <PencilLine className="absolute left-3 top-3 h-5 w-5 text-slate-400" />

                      <Textarea
                        rows={4}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your feedback here..."
                        className="min-h-[120px] w-full resize-y rounded-xl border-[#C9D8EB] bg-white pl-10 pt-3 text-sm leading-6 text-[#204B86] placeholder:text-slate-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/20 sm:min-h-[140px] sm:pl-11"
                      />
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:gap-3">

                    {/* SUBMIT */}
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={loading}
                      className="h-11 w-full gap-2 rounded-xl bg-[#204B86] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#163967] sm:h-12 sm:w-auto sm:px-7"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          Submit Feedback
                        </>
                      )}
                    </Button>

                    {/* RESET */}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleReset}
                      disabled={loading}
                      className="h-11 w-full gap-2 rounded-xl border border-[#204B86] bg-white px-5 text-sm font-semibold text-[#204B86] hover:bg-[#EAF4FF] sm:h-12 sm:w-auto sm:px-7"
                    >
                      <RotateCcw className="h-5 w-5" />
                      Reset
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
