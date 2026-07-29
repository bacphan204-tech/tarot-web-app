export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

export const spreads = {
  1: [
    {
      index: 1,
      name: "Thông điệp hiện tại",
      description: "Năng lượng và thông điệp quan trọng nhất dành cho bạn lúc này."
    }
  ],

  3: [
    {
      index: 1,
      name: "Quá khứ",
      description: "Những yếu tố trong quá khứ đang ảnh hưởng đến vấn đề."
    },
    {
      index: 2,
      name: "Hiện tại",
      description: "Năng lượng và tình trạng hiện tại."
    },
    {
      index: 3,
      name: "Xu hướng tương lai",
      description: "Hướng phát triển có khả năng hình thành nếu năng lượng hiện tại tiếp diễn."
    }
  ],

  7: [
    {
      index: 1,
      name: "Tình trạng hiện tại",
      description: "Bức tranh tổng thể của vấn đề."
    },
    {
      index: 2,
      name: "Ảnh hưởng từ quá khứ",
      description: "Điều trong quá khứ vẫn đang tác động."
    },
    {
      index: 3,
      name: "Trở ngại",
      description: "Điều đang cản trở hoặc tạo áp lực."
    },
    {
      index: 4,
      name: "Điều bạn đang mong muốn",
      description: "Mong muốn hoặc kỳ vọng sâu bên trong."
    },
    {
      index: 5,
      name: "Điều chưa được nhìn thấy",
      description: "Yếu tố tiềm ẩn mà bạn có thể chưa nhận ra."
    },
    {
      index: 6,
      name: "Lời khuyên",
      description: "Hướng tiếp cận được khuyến nghị."
    },
    {
      index: 7,
      name: "Xu hướng kết quả",
      description: "Hướng phát triển nếu năng lượng hiện tại tiếp tục."
    }
  ]
};