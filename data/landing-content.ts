import type { CtaSource } from "@/components/cta-button";

export const contact = {
  phone: "0909000999",
  phoneHref: "tel:0909000999",
  zaloHref: "https://zalo.me/0909000999",
};

export const navItems = [
  { label: "Dịch vụ", href: "#dich-vu" },
  { label: "Bảng giá", href: "#bang-gia" },
  { label: "Quy trình", href: "#quy-trinh" },
  { label: "An toàn", href: "#an-toan" },
];

export const heroStats = [
  { value: "4", label: "nhóm dịch vụ chăm sóc tại nhà" },
  { value: "5 bước", label: "tiếp nhận và theo dõi rõ ràng" },
  { value: "Hà Nội", label: "khu vực phục vụ chính" },
];

export const services = [
  {
    title: "Vỗ rung long đờm tại nhà",
    description:
      "Hỗ trợ làm thông thoáng đường thở, hướng dẫn theo dõi nhịp thở và dấu hiệu cần đi khám.",
    audience: "Phù hợp với trẻ nhỏ, người lớn tuổi hoặc người sau viêm hô hấp có nhiều đờm.",
    price: "Từ 250.000đ/lần",
    serviceKey: "vo-rung-long-dom",
  },
  {
    title: "Cắt chỉ / thay băng tại nhà",
    description:
      "Thực hiện chăm sóc vết thương, thay băng sạch và hướng dẫn theo dõi dấu hiệu bất thường.",
    audience: "Phù hợp với người sau phẫu thuật, khó di chuyển hoặc cần chăm sóc vết thương định kỳ.",
    price: "Từ 200.000đ/lần",
    serviceKey: "cat-chi-thay-bang",
  },
  {
    title: "Truyền dịch theo chỉ định",
    description:
      "Chỉ thực hiện khi có chỉ định phù hợp, có đánh giá tình trạng thực tế và theo dõi trong quá trình truyền.",
    audience: "Phù hợp với người đã được bác sĩ chỉ định truyền dịch và không có dấu hiệu cấp cứu.",
    price: "Từ 350.000đ/lần",
    serviceKey: "truyen-dich",
  },
  {
    title: "Chăm sóc bệnh nhân ung thư tại nhà",
    description:
      "Hỗ trợ chăm sóc cơ bản, vệ sinh, theo dõi triệu chứng và đồng hành cùng gia đình trong chăm sóc hằng ngày.",
    audience: "Phù hợp với gia đình cần hỗ trợ chăm sóc bệnh nhân ung thư tại nhà ở Hà Nội.",
    price: "Từ 500.000đ/buổi",
    serviceKey: "cham-soc-ung-thu",
  },
];

export const audiences = [
  "Gia đình có trẻ nhỏ bị ho đờm, cần hỗ trợ vỗ rung đúng cách.",
  "Người sau phẫu thuật cần thay băng, cắt chỉ hoặc theo dõi vết thương.",
  "Người bệnh khó di chuyển, cần chăm sóc tại nhà theo lịch hẹn.",
  "Gia đình đang chăm sóc bệnh nhân ung thư và cần thêm nhân lực chuyên môn.",
];

export const process = [
  {
    title: "Tiếp nhận qua Zalo hoặc hotline",
    text: "Gia đình gửi nhu cầu, khu vực, thời gian mong muốn và tình trạng hiện tại.",
  },
  {
    title: "Sàng lọc an toàn ban đầu",
    text: "HomeMediCare trao đổi dấu hiệu cần lưu ý và khuyến nghị đi viện nếu có nguy cơ cấp cứu.",
  },
  {
    title: "Xác nhận dịch vụ và chi phí dự kiến",
    text: "Thông tin giá được báo theo dịch vụ, khu vực, thời điểm và tình trạng thực tế.",
  },
  {
    title: "Nhân sự đến nhà thực hiện",
    text: "Quy trình ưu tiên vệ sinh, giao tiếp rõ ràng và theo dõi trong phạm vi dịch vụ.",
  },
  {
    title: "Hướng dẫn theo dõi sau chăm sóc",
    text: "Gia đình nhận lưu ý sau dịch vụ và dấu hiệu nên liên hệ cơ sở y tế.",
  },
];

export const reasons = [
  {
    title: "Tập trung vào chăm sóc tại nhà",
    text: "Dịch vụ được thiết kế cho bối cảnh gia đình, giảm bất tiện di chuyển khi không cần cấp cứu.",
  },
  {
    title: "Tư vấn rõ trước khi đặt lịch",
    text: "Gia đình được trao đổi trước về tình trạng, phạm vi hỗ trợ và chi phí dự kiến.",
  },
  {
    title: "Ngôn ngữ an toàn, không hứa quá mức",
    text: "HomeMediCare không thay thế cấp cứu, chẩn đoán hoặc điều trị chuyên khoa.",
  },
  {
    title: "Ưu tiên sự an tâm của gia đình",
    text: "Quy trình chăm sóc nhấn mạnh vệ sinh, theo dõi và hướng dẫn sau khi thực hiện.",
  },
];

export const safetyNotes = [
  "Chăm sóc tại nhà không thay thế cấp cứu, khám bệnh hoặc điều trị tại bệnh viện.",
  "Nếu có khó thở nặng, đau ngực, tím tái, lơ mơ, co giật, chảy máu nhiều hoặc diễn biến bất thường, cần gọi cấp cứu hoặc đến cơ sở y tế ngay.",
  "Truyền dịch chỉ thực hiện khi có chỉ định phù hợp và sau khi đánh giá tình trạng thực tế.",
  "HomeMediCare không cam kết khỏi bệnh, không chẩn đoán từ xa và không thực hiện dịch vụ ngoài phạm vi an toàn.",
];

export const faqs = [
  {
    question: "HomeMediCare phục vụ khu vực nào?",
    answer:
      "Khu vực phục vụ chính là Hà Nội. Một số khu vực xa trung tâm có thể cần xác nhận thêm về thời gian di chuyển và phụ phí.",
  },
  {
    question: "Tôi có thể đặt lịch qua đâu?",
    answer:
      "Gia đình có thể nhắn Zalo hoặc gọi hotline 0909000999 để được tư vấn và xác nhận lịch phù hợp.",
  },
  {
    question: "Giá hiển thị đã là giá cuối cùng chưa?",
    answer:
      "Giá trên trang là mức từ. Chi phí có thể thay đổi theo khu vực, thời gian phục vụ và tình trạng thực tế.",
  },
  {
    question: "Trẻ ho nhiều đờm có nên vỗ rung tại nhà không?",
    answer:
      "Vỗ rung có thể hỗ trợ trong một số trường hợp, nhưng cần trao đổi tình trạng cụ thể. Nếu trẻ khó thở, tím tái, bỏ bú, li bì hoặc sốt cao kéo dài, gia đình nên đưa trẻ đi khám ngay.",
  },
  {
    question: "Có truyền dịch tại nhà không?",
    answer:
      "Có, nhưng chỉ khi có chỉ định phù hợp và tình trạng không thuộc nhóm cần xử trí cấp cứu hoặc theo dõi tại bệnh viện.",
  },
  {
    question: "Dịch vụ có thay thế bác sĩ điều trị không?",
    answer:
      "Không. Dịch vụ chăm sóc tại nhà chỉ hỗ trợ trong phạm vi chăm sóc và theo dõi, không thay thế bác sĩ điều trị, cấp cứu hoặc cơ sở y tế.",
  },
];

export const pricingNote =
  "Chi phí có thể thay đổi theo khu vực, thời gian phục vụ và tình trạng thực tế.";

export const ctaLabels: Record<"zalo" | "phone", string> = {
  zalo: "Nhắn Zalo tư vấn ngay",
  phone: "Gọi hotline",
};

export const ctaSourceLabels: Record<CtaSource, string> = {
  hero: "hero",
  service: "service",
  pricing: "pricing",
  sticky: "sticky",
  final: "final",
};
