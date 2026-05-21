import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Payment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast({
        title: "Payment Method Required",
        description: "Please select a payment method to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("https://skillgo.africa/staging/api/payment/general-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: 199,
          currency: "USD",
          paymentMethod: selectedMethod,
          description: "Skillgo.africa AI Incubator - 4 Week Program",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to initiate payment");
      }

      const data = await response.json();

      // Redirect to payment provider if checkout URL is provided
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        toast({
          title: "Payment Initiated",
          description: "You will be redirected to complete your payment.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "Failed to process payment. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 pt-6">
        <BackButton fallbackPath="/" />
      </div>

      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-logo-blue/5 via-background to-logo-gold/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center rounded-full border border-logo-gold/30 bg-logo-gold/5 px-4 py-2 text-sm font-medium text-logo-gold backdrop-blur-sm mb-6">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Payment
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-8 bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent leading-tight">
              Complete Your Payment
            </h1>
          </div>
        </div>
      </section>

      {/* Payment Content */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-lg bg-white dark:bg-slate-950 border-2 border-logo-gold/20 shadow-lg">
              <div className="space-y-6 text-center">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">
                  Ready to Begin Your AI Journey?
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  You've successfully joined the waiting list! Now it's time to secure your spot in the next cohort. Complete your payment to confirm your enrollment in the Skillgo.africa AI Incubator.
                </p>

                {/* Payment Details Card */}
                <div className="mt-8 p-6 rounded-lg bg-gradient-to-br from-logo-blue/5 to-logo-gold/5 border border-logo-gold/20">
                  <div className="space-y-4 text-left">
                    <div className="flex justify-between items-center pb-4 border-b border-logo-gold/20">
                      <span className="font-semibold text-foreground">Skillgo.africa AI Incubator</span>
                      <span className="font-bold text-logo-gold text-lg">$199</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-foreground/70">
                      <span>4-week intensive program</span>
                      <span>Included</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-foreground/70">
                      <span>Mentor support</span>
                      <span>Included</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-foreground/70">
                      <span>Project certification</span>
                      <span>Included</span>
                    </div>
                    <div className="pt-4 border-t border-logo-gold/20 flex justify-between items-center font-bold text-lg">
                      <span>Total</span>
                      <span className="text-logo-gold">$199</span>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mt-8">
                  <h3 className="font-semibold text-foreground mb-4">Select Payment Method</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => setSelectedMethod("card")}
                      className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-3 font-semibold ${
                        selectedMethod === "card"
                          ? "border-logo-blue/60 bg-logo-blue/5 text-foreground"
                          : "border-logo-blue/30 hover:border-logo-blue/60 text-foreground hover:shadow-md"
                      }`}
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5 9h14V5H5v4zm14-5v5h5V4h-5zm0 6v5h5v-5h-5zM5 15h14v-5H5v5zm0 1v5h14v-5H5z"/>
                      </svg>
                      Card Payment
                    </button>
                    <button
                      onClick={() => setSelectedMethod("mobile")}
                      className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-3 font-semibold ${
                        selectedMethod === "mobile"
                          ? "border-logo-gold/60 bg-logo-gold/5 text-foreground"
                          : "border-logo-gold/30 hover:border-logo-gold/60 text-foreground hover:shadow-md"
                      }`}
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                      </svg>
                      Mobile Money
                    </button>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={handlePayment}
                  disabled={isLoading || !selectedMethod}
                  className="w-full bg-gradient-to-r from-logo-gold to-logo-gold hover:from-logo-gold/90 hover:to-logo-gold/90 text-white mt-8 py-6 text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      Proceed to Payment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-foreground/60 mt-6">
                  Your payment is secure and encrypted. We accept all major payment methods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Payment;
