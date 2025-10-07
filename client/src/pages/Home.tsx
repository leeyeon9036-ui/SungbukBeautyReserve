import { Link } from "wouter";
import { Shield } from "lucide-react";
import Hero from "@/components/Hero";
import BookingForm from "@/components/BookingForm";
import AdvertiserForm from "@/components/AdvertiserForm";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();

  const handleBookingSubmit = (data: any) => {
    toast({
      title: "예약 신청 완료",
      description: "예약 신청이 접수되었습니다. 곧 연락드리겠습니다.",
    });
  };

  const handleAdSubmit = (data: any) => {
    toast({
      title: "광고 신청 완료",
      description: "광고 신청이 접수되었습니다. 담당자가 연락드리겠습니다.",
    });
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl flex h-16 md:h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg md:text-xl">성북구 미용실 예약</span>
          </div>
          
          <Link href="/admin">
            <Button variant="ghost" data-testid="link-admin">
              관리자
            </Button>
          </Link>
        </div>
      </header>

      <main>
        <Hero />
        <BookingForm onSubmit={handleBookingSubmit} />
        <AdvertiserForm onSubmit={handleAdSubmit} />
      </main>

      <footer className="py-12 bg-muted/30 border-t">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">서비스 소개</h3>
              <p className="text-sm text-muted-foreground">
                성북구 대학생을 위한<br />
                미용실 예약 대행 서비스
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">문의</h3>
              <p className="text-sm text-muted-foreground">
                이메일: contact@seongbuk-salon.kr<br />
                전화: 02-1234-5678
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">법적 고지</h3>
              <p className="text-sm text-muted-foreground">
                © 2024 성북구 미용실 예약.<br />
                All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
