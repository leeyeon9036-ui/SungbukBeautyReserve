import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const formSchema = z.object({
  companyName: z.string().min(1, "기업명을 입력해주세요"),
  representative: z.string().min(1, "대표자명을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
});

type FormData = z.infer<typeof formSchema>;

interface AdvertiserFormProps {
  onSubmit?: (data: FormData) => void;
}

export default function AdvertiserForm({ onSubmit }: AdvertiserFormProps) {
  const queryClient = useQueryClient();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      representative: "",
      phone: "",
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const res = await apiRequest("POST", "/api/advertisers", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/advertisers"] });
      form.reset();
    },
  });

  const handleSubmit = (data: FormData) => {
    mutation.mutate(data);
    if (onSubmit) {
      onSubmit(data);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 via-accent/20 to-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-accent rounded-full">
              <Megaphone className="w-4 h-4 text-accent-foreground" />
              <span className="text-sm font-medium text-accent-foreground">광고주 모집</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              배너 광고주를 모집합니다
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                성북구 대학생들에게 직접 도달하는 효과적인 광고 채널을 제공합니다.
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>월 평균 방문자 수: 5,000명+</li>
                <li>타겟층: 성북구 대학생</li>
                <li>합리적인 광고 비용</li>
                <li>맞춤형 광고 솔루션 제공</li>
              </ul>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>광고 신청</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>기업명</FormLabel>
                        <FormControl>
                          <Input placeholder="(주)회사명" {...field} data-testid="input-company" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="representative"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>대표자명</FormLabel>
                        <FormControl>
                          <Input placeholder="홍길동" {...field} data-testid="input-representative" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>전화번호</FormLabel>
                        <FormControl>
                          <Input placeholder="02-1234-5678" {...field} data-testid="input-ad-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이메일</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="company@example.com" {...field} data-testid="input-ad-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12"
                    disabled={mutation.isPending}
                    data-testid="button-submit-ad"
                  >
                    {mutation.isPending ? "신청 중..." : "광고 신청하기"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
