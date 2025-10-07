import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Clock, Upload, User, Phone, Mail, Building2, Hash, MapPin, DollarSign, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const formSchema = z.object({
  date: z.string().min(1, "예약 날짜를 선택해주세요"),
  time: z.string().min(1, "예약 시간을 선택해주세요"),
  name: z.string().min(1, "이름을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  school: z.string().min(1, "학교를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  location: z.string().min(1, "위치를 선택해주세요"),
  priceRange: z.string().min(1, "가격대를 선택해주세요"),
  stylistGender: z.string().min(1, "미용사 성별을 선택해주세요"),
  stylistAge: z.string().min(1, "미용사 연령대를 선택해주세요"),
  desiredStyle: z.string().min(1, "원하는 스타일을 입력해주세요"),
  additionalRequests: z.string().optional(),
  imageUrl: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const TIME_SLOTS = Array.from({ length: 19 }, (_, i) => {
  const hour = Math.floor(9 + i / 2);
  const minute = i % 2 === 0 ? "00" : "30";
  return `${hour.toString().padStart(2, '0')}:${minute}`;
});

const SEONGBUK_DONGS = [
  "성북동", "삼선동", "동선동", "돈암동", "안암동", "보문동",
  "정릉동", "길음동", "종암동", "월곡동", "장위동", "석관동"
];

const PRICE_RANGES = ["1만원 이하", "1~2만원", "2~3만원", "3~5만원", "5만원 이상"];
const GENDER_OPTIONS = ["무관", "남성", "여성"];
const AGE_RANGES = ["무관", "20대", "30대", "40대", "50대 이상"];

interface BookingFormProps {
  onSubmit?: (data: FormData) => void;
}

export default function BookingForm({ onSubmit }: BookingFormProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const queryClient = useQueryClient();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: "",
      time: "",
      name: "",
      phone: "",
      school: "",
      studentId: "",
      email: "",
      location: "",
      priceRange: "",
      stylistGender: "",
      stylistAge: "",
      desiredStyle: "",
      additionalRequests: "",
      imageUrl: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const res = await apiRequest("POST", "/api/bookings", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      form.reset();
      setSelectedImage(null);
    },
  });

  const handleSubmit = (data: FormData) => {
    const submitData = {
      ...data,
      imageUrl: selectedImage || undefined,
    };
    mutation.mutate(submitData);
    if (onSubmit) {
      onSubmit(submitData);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="booking-form" className="py-12 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">미용실 예약 신청</h2>
          <p className="text-muted-foreground text-lg">
            아래 정보를 입력하시면 최적의 미용실을 찾아 예약해드립니다
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  예약 정보
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>예약 날짜</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>시간대</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-time">
                              <SelectValue placeholder="시간 선택" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {TIME_SLOTS.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이름</FormLabel>
                        <FormControl>
                          <Input placeholder="홍길동" {...field} data-testid="input-name" />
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
                          <Input placeholder="010-1234-5678" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="school"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>학교</FormLabel>
                        <FormControl>
                          <Input placeholder="고려대학교" {...field} data-testid="input-school" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="studentId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>학번</FormLabel>
                        <FormControl>
                          <Input placeholder="2024123456" {...field} data-testid="input-student-id" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>이메일</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="student@university.ac.kr" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  요구사항
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>위치 (성북구)</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-location">
                              <SelectValue placeholder="동 선택" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {SEONGBUK_DONGS.map((dong) => (
                              <SelectItem key={dong} value={dong}>
                                {dong}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priceRange"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>가격대</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-price">
                              <SelectValue placeholder="가격대 선택" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PRICE_RANGES.map((range) => (
                              <SelectItem key={range} value={range}>
                                {range}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="stylistGender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>미용사 성별</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-gender">
                              <SelectValue placeholder="성별 선택" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {GENDER_OPTIONS.map((gender) => (
                              <SelectItem key={gender} value={gender}>
                                {gender}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="stylistAge"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>미용사 연령대</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-age">
                              <SelectValue placeholder="연령대 선택" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {AGE_RANGES.map((age) => (
                              <SelectItem key={age} value={age}>
                                {age}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="desiredStyle"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>원하는 스타일</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="원하는 헤어스타일을 자세히 설명해주세요"
                            className="resize-none h-24"
                            {...field}
                            data-testid="textarea-style"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="additionalRequests"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>기타 요청사항 <span className="text-muted-foreground text-sm">(선택사항)</span></FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="추가로 전달하실 내용이 있으면 작성해주세요"
                            className="resize-none h-24"
                            {...field}
                            data-testid="textarea-additional"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="md:col-span-2">
                    <FormLabel>참고 사진 업로드 <span className="text-muted-foreground text-sm">(선택사항)</span></FormLabel>
                    <div className="mt-2">
                      <label 
                        htmlFor="image-upload"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-md hover-elevate cursor-pointer transition-colors"
                        data-testid="label-image-upload"
                      >
                        {selectedImage ? (
                          <img src={selectedImage} alt="Preview" className="h-full object-contain" />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Upload className="w-8 h-8" />
                            <span className="text-sm">클릭하여 사진 업로드</span>
                          </div>
                        )}
                        <input
                          id="image-upload"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageChange}
                          data-testid="input-image"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button 
                type="submit" 
                size="lg" 
                className="w-full md:w-auto min-w-48 h-12"
                disabled={mutation.isPending}
                data-testid="button-submit-booking"
              >
                {mutation.isPending ? "신청 중..." : "예약 신청하기"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
