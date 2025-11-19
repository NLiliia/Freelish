import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Ім'я має містити мінімум 2 символи" })
    .max(100, { message: "Ім'я занадто довге" }),
  email: z.string()
    .trim()
    .email({ message: "Некоректна email адреса" })
    .max(255, { message: "Email занадто довгий" }),
  phone: z.string()
    .trim()
    .min(10, { message: "Введіть коректний номер телефону" })
    .max(20, { message: "Номер телефону занадто довгий" }),
  language: z.string().min(1, { message: "Оберіть мову" }),
  level: z.string().min(1, { message: "Оберіть рівень" }),
  format: z.string().min(1, { message: "Оберіть формат" }),
  message: z.string()
    .trim()
    .max(1000, { message: "Повідомлення занадто довге (максимум 1000 символів)" })
    .optional(),
});

type FormData = z.infer<typeof formSchema>;

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      console.log("Form data:", data);

      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Заявку відправлено! ✅",
        description: "Ми зв'яжемося з вами найближчим часом.",
      });
      
      reset();
    } catch (error) {
      toast({
        title: "Помилка",
        description: "Не вдалося відправити заявку. Спробуйте ще раз.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <Card className="border-2 border-accent shadow-2xl">
          <CardHeader className="bg-secondary/30 text-center">
            <CardTitle className="text-3xl md:text-4xl font-black text-primary">
              Запишіться на безкоштовну консультацію
            </CardTitle>
            <CardDescription className="text-lg">
              Заповніть форму і наш менеджер зв'яжеться з вами протягом 24 годин
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Ім'я та прізвище *</Label>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="Введіть ваше ім'я"
                    className={errors.name ? "border-destructive" : "border-2"}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон *</Label>
                  <Input
                    id="phone"
                    {...register("phone")}
                    placeholder="+380 XX XXX XX XX"
                    className={errors.phone ? "border-destructive" : "border-2"}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="example@email.com"
                  className={errors.email ? "border-destructive" : "border-2"}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Мова *</Label>
                  <Select onValueChange={(value) => setValue("language", value)}>
                    <SelectTrigger id="language" className={errors.language ? "border-destructive" : "border-2"}>
                      <SelectValue placeholder="Оберіть мову" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">Англійська</SelectItem>
                      <SelectItem value="german">Німецька</SelectItem>
                      <SelectItem value="french">Французька</SelectItem>
                      <SelectItem value="spanish">Іспанська</SelectItem>
                      <SelectItem value="italian">Італійська</SelectItem>
                      <SelectItem value="polish">Польська</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.language && (
                    <p className="text-sm text-destructive">{errors.language.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level">Рівень *</Label>
                  <Select onValueChange={(value) => setValue("level", value)}>
                    <SelectTrigger id="level" className={errors.level ? "border-destructive" : "border-2"}>
                      <SelectValue placeholder="Ваш рівень" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Початківець (A1-A2)</SelectItem>
                      <SelectItem value="intermediate">Середній (B1-B2)</SelectItem>
                      <SelectItem value="advanced">Просунутий (C1-C2)</SelectItem>
                      <SelectItem value="unknown">Не знаю</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.level && (
                    <p className="text-sm text-destructive">{errors.level.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="format">Формат *</Label>
                  <Select onValueChange={(value) => setValue("format", value)}>
                    <SelectTrigger id="format" className={errors.format ? "border-destructive" : "border-2"}>
                      <SelectValue placeholder="Формат навчання" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online-individual">Онлайн індивідуально</SelectItem>
                      <SelectItem value="online-group">Онлайн в групі</SelectItem>
                      <SelectItem value="offline-individual">Офлайн індивідуально</SelectItem>
                      <SelectItem value="offline-group">Офлайн в групі</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.format && (
                    <p className="text-sm text-destructive">{errors.format.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Додаткова інформація</Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder="Розкажіть про ваші цілі та побажання..."
                  rows={4}
                  className={errors.message ? "border-destructive" : "border-2"}
                />
                {errors.message && (
                  <p className="text-sm text-destructive">{errors.message.message}</p>
                )}
              </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg py-2 mb-4 whitespace-normal h-auto" // 👈 Ось виправлення
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Відправка..." : "Записатись на консультацію"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                    Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
                </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactForm;