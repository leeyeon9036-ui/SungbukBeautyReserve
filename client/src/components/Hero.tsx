import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToForm = () => {
    const formElement = document.getElementById('booking-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center bg-gradient-to-br from-primary via-primary/90 to-primary/70">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02ek0yNCAzOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-4 py-1.5 bg-primary-foreground/20 backdrop-blur-sm rounded-full">
            <span className="text-primary-foreground text-sm font-medium">성북구 대학생 전용</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            원하는 스타일,<br />
            편리한 예약 대행 서비스
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            성북구 대학생을 위한 맞춤 미용실 예약 서비스.<br />
            빠르고 편리하게 원하는 스타일의 미용실을 찾아드립니다.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              onClick={scrollToForm}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-12 px-8"
              data-testid="button-scroll-to-form"
            >
              예약 신청하기
            </Button>
          </div>
          
          <button 
            onClick={scrollToForm}
            className="mt-12 flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            data-testid="button-scroll-indicator"
          >
            <span className="text-sm">아래로 스크롤</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
