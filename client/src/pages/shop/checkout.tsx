import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Check, CreditCard, MapPin, Package, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { StorefrontHeader } from "@/components/storefront/header";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart } from "@/store/slices/cartSlice";
import { addOrder } from "@/store/slices/ordersSlice";
import { useToast } from "@/hooks/use-toast";

type CheckoutStep = "shipping" | "payment" | "review";

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const cartItems = useAppSelector((state) => state.cart.items);
  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "card",
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const steps: { key: CheckoutStep; label: string; icon: typeof MapPin }[] = [
    { key: "shipping", label: "Доставка", icon: MapPin },
    { key: "payment", label: "Оплата", icon: CreditCard },
    { key: "review", label: "Подтверждение", icon: Check },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    const orderId = `order-${Date.now()}`;
    const order = {
      id: orderId,
      customerId: "customer-1",
      storeId: "store-1",
      status: "new" as const,
      total: total.toString(),
      shippingAddress: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
      createdAt: new Date(),
      items: cartItems.map((item, index) => ({
        id: `item-${orderId}-${index}`,
        orderId,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price.toString(),
      })),
    };

    dispatch(addOrder(order));
    dispatch(clearCart());
    
    toast({
      title: "Заказ оформлен!",
      description: `Номер заказа: ${orderId}`,
    });

    setIsSubmitting(false);
    setLocation("/account");
  };

  if (cartItems.length === 0 && step !== "review") {
    return (
      <div className="min-h-screen bg-background">
        <StorefrontHeader />
        <CartDrawer />
        <main className="container mx-auto px-4 py-16 text-center">
          <div className="rounded-full bg-muted p-6 w-fit mx-auto mb-4">
            <ShoppingCart className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Корзина пуста</h1>
          <p className="text-muted-foreground mb-6">
            Добавьте товары в корзину для оформления заказа
          </p>
          <Link href="/shop">
            <Button data-testid="button-go-shopping">Перейти к покупкам</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <StorefrontHeader />
      <CartDrawer />

      <main className="container mx-auto px-4 py-8">
        <Link href="/shop">
          <Button variant="ghost" className="mb-6" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Продолжить покупки
          </Button>
        </Link>

        <div className="flex items-center justify-center gap-4 mb-8">
          {steps.map((s, index) => (
            <div key={s.key} className="flex items-center gap-2">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step === s.key
                    ? "bg-primary text-primary-foreground"
                    : steps.indexOf(steps.find((st) => st.key === step)!) > index
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <s.icon className="h-5 w-5" />
              </div>
              <span
                className={`hidden sm:inline font-medium ${
                  step === s.key ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
              {index < steps.length - 1 && (
                <div className="w-8 h-px bg-border mx-2" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === "shipping" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Адрес доставки
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">ФИО</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Иванов Иван Иванович"
                        data-testid="input-full-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+7 (999) 123-45-67"
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Адрес</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Улица, дом, квартира"
                      data-testid="input-address"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Город</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Москва"
                        data-testid="input-city"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Индекс</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        placeholder="123456"
                        data-testid="input-postal-code"
                      />
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => setStep("payment")}
                    data-testid="button-continue-to-payment"
                  >
                    Продолжить к оплате
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === "payment" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Способ оплаты
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(value) =>
                      setFormData({ ...formData, paymentMethod: value })
                    }
                  >
                    <div className="flex items-center space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                      <RadioGroupItem value="card" id="card" data-testid="radio-card" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">
                        <div className="font-medium">Банковская карта</div>
                        <div className="text-sm text-muted-foreground">
                          Visa, Mastercard, Мир
                        </div>
                      </Label>
                      <CreditCard className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                      <RadioGroupItem value="cash" id="cash" data-testid="radio-cash" />
                      <Label htmlFor="cash" className="flex-1 cursor-pointer">
                        <div className="font-medium">Наличными при получении</div>
                        <div className="text-sm text-muted-foreground">
                          Оплата курьеру
                        </div>
                      </Label>
                      <Package className="h-6 w-6 text-muted-foreground" />
                    </div>
                  </RadioGroup>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setStep("shipping")}
                      data-testid="button-back-to-shipping"
                    >
                      Назад
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={() => setStep("review")}
                      data-testid="button-continue-to-review"
                    >
                      Проверить заказ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === "review" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    Подтверждение заказа
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-2">Адрес доставки</h3>
                    <p className="text-muted-foreground">
                      {formData.fullName}
                      <br />
                      {formData.address}, {formData.city}, {formData.postalCode}
                      <br />
                      {formData.phone}
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-medium mb-2">Способ оплаты</h3>
                    <p className="text-muted-foreground">
                      {formData.paymentMethod === "card"
                        ? "Банковская карта"
                        : "Наличными при получении"}
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-medium mb-3">Товары</h3>
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div
                          key={item.productId}
                          className="flex items-center gap-4"
                        >
                          <div className="h-16 w-16 rounded-md bg-muted overflow-hidden shrink-0">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.productName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center">
                                <Package className="h-6 w-6 text-muted-foreground/40" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{item.productName}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.quantity} × {item.price.toLocaleString("ru-RU")} ₽
                            </p>
                          </div>
                          <p className="font-medium">
                            {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setStep("payment")}
                      data-testid="button-back-to-payment"
                    >
                      Назад
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      data-testid="button-place-order"
                    >
                      {isSubmitting ? "Оформление..." : "Оформить заказ"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Ваш заказ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between gap-2 text-sm"
                  >
                    <span className="text-muted-foreground truncate flex-1">
                      {item.productName} × {item.quantity}
                    </span>
                    <span className="font-medium">
                      {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between">
                  <span>Доставка</span>
                  <span className="text-muted-foreground">Бесплатно</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Итого</span>
                  <span data-testid="text-checkout-total">
                    {total.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
