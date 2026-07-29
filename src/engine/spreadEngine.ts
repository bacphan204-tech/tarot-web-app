import type { SpreadType } from "../types/tarot";

export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

/**
 * Mỗi vị trí được viết như một câu hỏi mà Tarot reader cần trả lời.
 * Kết quả tương lai luôn được hiểu là xu hướng hiện tại, không phải số phận cố định.
 */
export const spreads: Record<SpreadType, SpreadPosition[]> = {
  1: [
    {
      index: 1,
      name: "Chỉ dẫn cho hiện tại",
      description:
        "Điều quan trọng nhất bạn cần nhìn rõ và cách nên ứng xử ở thời điểm này.",
    },
  ],

  3: [
    {
      index: 1,
      name: "Nền tảng đã hình thành",
      description:
        "Trải nghiệm, lựa chọn hoặc mẫu hình cũ đang đặt nền cho tình huống hiện tại.",
    },
    {
      index: 2,
      name: "Trọng tâm hiện tại",
      description:
        "Cơ chế đang hoạt động rõ nhất và điều bạn cần đối diện ngay lúc này.",
    },
    {
      index: 3,
      name: "Hướng phát triển",
      description:
        "Xu hướng có thể hình thành nếu cách nhìn và cách hành động hiện tại tiếp tục.",
    },
  ],

  7: [
    {
      index: 1,
      name: "Hoàn cảnh hiện tại",
      description:
        "Bức tranh bề mặt và trạng thái chung của vấn đề ở thời điểm này.",
    },
    {
      index: 2,
      name: "Điều bạn đang nhận thức",
      description:
        "Cách bạn đang lý giải tình huống, điều bạn tin là quan trọng hoặc đang cố kiểm soát.",
    },
    {
      index: 3,
      name: "Gốc rễ chưa được nhìn rõ",
      description:
        "Nhu cầu, động lực hoặc sự thật sâu hơn đang âm thầm chi phối lựa chọn.",
    },
    {
      index: 4,
      name: "Nỗi sợ và trở ngại",
      description:
        "Điểm dễ khiến bạn phòng thủ, trì hoãn hoặc lặp lại một phản ứng không còn có ích.",
    },
    {
      index: 5,
      name: "Tác động bên ngoài",
      description:
        "Con người, hoàn cảnh hoặc dữ kiện thực tế nằm ngoài mong muốn chủ quan của bạn.",
    },
    {
      index: 6,
      name: "Quyền lựa chọn",
      description:
        "Điều bạn thực sự có thể thay đổi và cách hành động phù hợp nhất với mình.",
    },
    {
      index: 7,
      name: "Xu hướng hiện tại",
      description:
        "Hướng phát triển có khả năng cao hơn nếu toàn bộ năng lượng hiện tại không thay đổi.",
    },
  ],
};
