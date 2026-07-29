import type { DrawnCard } from "./deckEngine";
import type { SpreadPosition } from "./spreadEngine";
import { spreads } from "./spreadEngine";
import { getMeaningProfile } from "../data/tarotMeanings";
import type { MeaningTone } from "../data/tarotMeanings";
import type {
  SpreadType,
  TarotCard,
  TarotCategory,
  TarotElement,
  TarotRank,
  TarotSuit,
} from "../types/tarot";

export type InsightEmphasis = "default" | "violet" | "gold" | "caution";

export interface InsightSection {
  id: string;
  title: string;
  content: string;
  emphasis?: InsightEmphasis;
}

export interface ReadingGuidance {
  doNow: string;
  avoid: string;
  observe: string;
  boundary: string;
  reflection: string;
}

export interface InterpretedCard {
  drawn: DrawnCard;
  position: SpreadPosition;
  identity: string;
  coreMeaning: string;
  contextMeaning: string;
  positionMeaning: string;
  roleInsight: string;
  signal: string;
  practicalFocus: string;
  reflectionQuestion: string;
  advice: string;
  warning: string;
  tone: MeaningTone;
}

export interface ReadingInterpretation {
  cards: InterpretedCard[];

  /** Các trường cũ được giữ lại để không làm hỏng phần lưu/chia sẻ/tải ảnh. */
  overview: string;
  connection: string;
  energyInsight: string;
  conclusion: string;
  finalMessage: string;
  advice: string;
  warning: string;
  overallTone: MeaningTone;

  /** Các trường mới dành cho giao diện đọc bài chuyên sâu. */
  headline: string;
  depthLabel: string;
  confidenceNote: string;
  sections: InsightSection[];
  guidance: ReadingGuidance;
  currentPath?: string;
  intentionalPath?: string;
}

interface CardWisdom {
  need: string;
  shadow: string;
  agency: string;
  question: string;
}

interface SuitWisdom extends CardWisdom {
  evidence: Record<TarotCategory, string>;
  action: Record<TarotCategory, string>;
  boundary: Record<TarotCategory, string>;
}

interface RankWisdom {
  stage: string;
  pressure: string;
  question: string;
}

type PairRelation =
  | "amplifies"
  | "supports"
  | "challenges"
  | "redirects"
  | "grounds";

const categoryNames: Record<TarotCategory, string> = {
  love: "tình duyên",
  career: "sự nghiệp",
  study: "học tập",
};

const suitNames: Record<TarotSuit, string> = {
  wands: "Gậy",
  cups: "Cốc",
  swords: "Kiếm",
  pentacles: "Tiền Xu",
};

const rankNames: Record<TarotRank, string> = {
  ace: "Át",
  two: "Hai",
  three: "Ba",
  four: "Bốn",
  five: "Năm",
  six: "Sáu",
  seven: "Bảy",
  eight: "Tám",
  nine: "Chín",
  ten: "Mười",
  page: "Tiểu Đồng",
  knight: "Hiệp Sĩ",
  queen: "Nữ Hoàng",
  king: "Vua",
};

const categoryGrounding: Record<
  TarotCategory,
  {
    truth: string;
    agency: string;
    boundary: string;
    verification: string;
  }
> = {
  love: {
    truth:
      "Tình cảm đáng tin không chỉ nằm ở cảm xúc mạnh, mà còn ở sự nhất quán, khả năng đối thoại và mức độ tôn trọng lẫn nhau.",
    agency:
      "Bạn không thể quyết định thay cảm xúc của người khác, nhưng có thể lựa chọn cách giao tiếp, giới hạn chờ đợi và tiêu chuẩn mình muốn giữ.",
    boundary:
      "Không đánh đổi lòng tự trọng, sự an toàn cảm xúc hoặc quyền được nhận một câu trả lời rõ ràng chỉ để duy trì kết nối.",
    verification:
      "Hãy kiểm chứng qua hành động lặp lại, khả năng chịu trách nhiệm và cách người liên quan phản hồi khi bạn nói rõ nhu cầu.",
  },
  career: {
    truth:
      "Một hướng nghề nghiệp bền vững cần được nhìn qua năng lực, điều kiện thực tế, quyền lợi và khả năng phát triển lâu dài, không chỉ qua cảm hứng nhất thời.",
    agency:
      "Bạn có thể chủ động chuẩn bị dữ kiện, nâng kỹ năng, làm rõ kỳ vọng và chọn bước đi có rủi ro phù hợp với nguồn lực hiện tại.",
    boundary:
      "Không chấp nhận sự mơ hồ kéo dài về trách nhiệm, thu nhập hoặc cơ hội phát triển chỉ vì sợ phải bắt đầu lại.",
    verification:
      "Hãy kiểm chứng bằng mục tiêu, thời hạn, trách nhiệm, phản hồi thực tế và kết quả có thể đo lường.",
  },
  study: {
    truth:
      "Kết quả học tập hiếm khi phụ thuộc hoàn toàn vào cảm hứng; điều tạo khác biệt thường là phương pháp đúng, nhịp độ đều và phản hồi kịp thời.",
    agency:
      "Bạn có thể điều chỉnh lịch học, cách luyện tập, môi trường tập trung và thời điểm tìm sự hỗ trợ.",
    boundary:
      "Không dùng một kết quả tạm thời để kết luận về giá trị hoặc khả năng lâu dài của bản thân.",
    verification:
      "Hãy kiểm chứng bằng số buổi học thực chất, dạng lỗi lặp lại, mức độ nhớ lại kiến thức và tiến bộ qua từng lần luyện tập.",
  },
};

const suitContext: Record<
  TarotCategory,
  Record<TarotSuit, string>
> = {
  love: {
    wands:
      "sức hút, nhịp chủ động và cách cảm xúc được chuyển thành hành động",
    cups:
      "độ chân thành, khả năng mở lòng và mức độ cảm xúc được đáp lại",
    swords:
      "giao tiếp, giả định, ranh giới và những điều cần được nói rõ",
    pentacles:
      "sự ổn định, cam kết thực tế và điều hai bên thật sự xây dựng cùng nhau",
  },
  career: {
    wands:
      "tham vọng, động lực, khả năng khởi xướng và cách bạn nắm cơ hội",
    cups:
      "mức độ phù hợp cảm xúc, quan hệ làm việc và ý nghĩa bạn tìm thấy trong công việc",
    swords:
      "chiến lược, quyết định, giao tiếp và cách giải quyết xung đột",
    pentacles:
      "tay nghề, tài chính, tính ổn định và kết quả có thể đo lường",
  },
  study: {
    wands:
      "động lực, tinh thần khám phá và khả năng bắt đầu việc học một cách chủ động",
    cups:
      "cảm hứng, trạng thái cảm xúc và mức độ kết nối với điều đang học",
    swords:
      "tư duy, áp lực, khả năng phân tích và độ tập trung",
    pentacles:
      "kỷ luật, phương pháp, tiến độ và việc biến kiến thức thành kỹ năng",
  },
};

const suitWisdom: Record<TarotSuit, SuitWisdom> = {
  wands: {
    need: "được hành động, thể hiện ý chí và tạo ra chuyển động",
    shadow:
      "dễ nóng vội, theo đuổi cảm giác hứng khởi hoặc tiêu hao năng lượng trước khi có nền tảng",
    agency:
      "chọn một hướng đủ rõ rồi chuyển động lực thành bước đi có giới hạn và thời hạn",
    question:
      "Bạn đang hành động vì điều thật sự quan trọng, hay chỉ vì không chịu được cảm giác đứng yên?",
    evidence: {
      love:
        "sự chủ động có được duy trì sau giai đoạn hứng khởi, hay chỉ xuất hiện khi cảm xúc lên cao",
      career:
        "ý tưởng có được chuyển thành kế hoạch, người chịu trách nhiệm và mốc hoàn thành cụ thể hay không",
      study:
        "động lực có tạo thành buổi học thực chất, hay chỉ dừng ở việc lập kế hoạch và bắt đầu nhiều thứ",
    },
    action: {
      love:
        "thể hiện mong muốn bằng một hành động rõ ràng, nhưng để đối phương có không gian đáp lại tự nguyện",
      career:
        "chọn một ưu tiên có tác động cao và hoàn thành bước đầu tiên trước khi mở thêm hướng mới",
      study:
        "bắt đầu bằng một phiên học ngắn có mục tiêu cụ thể thay vì chờ cảm hứng hoàn hảo",
    },
    boundary: {
      love:
        "không biến sự chủ động thành việc liên tục đuổi theo một người không đáp lại tương xứng",
      career:
        "không nhận thêm trách nhiệm chỉ để chứng minh giá trị khi quyền hạn và nguồn lực chưa rõ",
      study:
        "không ép bản thân học quá sức trong vài ngày rồi cạn kiệt và bỏ dở",
    },
  },
  cups: {
    need: "được cảm nhận, thấu hiểu và kết nối một cách chân thành",
    shadow:
      "dễ lý tưởng hóa, đọc mong muốn của mình thành sự thật hoặc để cảm xúc thay thế dữ kiện",
    agency:
      "thừa nhận cảm xúc nhưng đánh giá tình huống qua sự đáp lại và tính nhất quán",
    question:
      "Điều bạn đang cảm thấy có được thực tế nâng đỡ, hay đang được nuôi chủ yếu bằng hy vọng?",
    evidence: {
      love:
        "cảm xúc có đi cùng sự quan tâm ổn định, lắng nghe và sẵn sàng giải quyết vấn đề hay không",
      career:
        "môi trường có thật sự phù hợp với giá trị của bạn, hay chỉ tạo cảm giác dễ chịu trong ngắn hạn",
      study:
        "trạng thái cảm xúc nào giúp bạn học tốt hơn và trạng thái nào đang khiến bạn trì hoãn",
    },
    action: {
      love:
        "gọi đúng tên cảm xúc và nhu cầu của mình, sau đó lắng nghe câu trả lời thay vì tự hoàn thành phần còn thiếu",
      career:
        "xác định điều khiến công việc có ý nghĩa với bạn rồi đối chiếu nó với điều kiện thực tế",
      study:
        "ổn định cảm xúc trước, sau đó quay lại một nhiệm vụ nhỏ đủ rõ để lấy lại nhịp học",
    },
    boundary: {
      love:
        "không dùng lòng cảm thông để hợp lý hóa sự thiếu tôn trọng hoặc thiếu nhất quán",
      career:
        "không ở lại chỉ vì tình cảm với tập thể nếu vai trò đang làm bạn kiệt sức hoặc dừng phát triển",
      study:
        "không để tâm trạng của một ngày quyết định toàn bộ cách bạn đánh giá khả năng của mình",
    },
  },
  swords: {
    need: "được hiểu rõ, gọi đúng tên vấn đề và đưa ra lựa chọn có lý trí",
    shadow:
      "dễ suy nghĩ vòng lặp, phòng thủ bằng lý lẽ hoặc biến điều chưa biết thành kịch bản tiêu cực",
    agency:
      "tách dữ kiện khỏi suy đoán và nói điều cần nói bằng ngôn ngữ rõ nhưng không gây tổn thương",
    question:
      "Điều nào bạn thật sự biết, điều nào chỉ là suy luận, và điều nào cần được hỏi trực tiếp?",
    evidence: {
      love:
        "người liên quan có trả lời thẳng, giữ lời và sẵn sàng đối thoại khi xuất hiện bất đồng hay không",
      career:
        "quyết định có dựa trên dữ liệu, tiêu chí và trao đổi minh bạch hay chủ yếu dựa trên áp lực",
      study:
        "bạn đang sai ở phần kiến thức, cách suy luận hay do mất tập trung và căng thẳng",
    },
    action: {
      love:
        "chuẩn bị một cuộc trao đổi ngắn, tập trung vào hành vi và nhu cầu thay vì quy kết động cơ",
      career:
        "viết ra các phương án, tiêu chí đánh giá và dữ kiện còn thiếu trước khi quyết định",
      study:
        "phân loại lỗi sai rồi luyện đúng nhóm lỗi thay vì tiếp tục làm bài một cách dàn trải",
    },
    boundary: {
      love:
        "không tiếp tục một cuộc tranh luận khi hai bên chỉ đang cố thắng thay vì hiểu nhau",
      career:
        "không nhận một cam kết quan trọng khi điều khoản, vai trò hoặc kỳ vọng vẫn chưa rõ",
      study:
        "không dùng sự tự chỉ trích như một phương pháp ép bản thân tiến bộ",
    },
  },
  pentacles: {
    need: "được xây dựng nền tảng, tạo sự ổn định và nhìn thấy kết quả thực tế",
    shadow:
      "dễ bám vào điều quen thuộc, đo giá trị bằng thành quả hoặc chậm thay đổi dù cấu trúc cũ không còn phù hợp",
    agency:
      "đưa vấn đề về thời gian, nguồn lực, thói quen và cam kết có thể kiểm chứng",
    question:
      "Điều gì trong tình huống này đang thật sự được xây dựng, chứ không chỉ được nói đến?",
    evidence: {
      love:
        "hai người có dành thời gian, giữ lời và cùng xử lý những vấn đề đời sống thực tế hay không",
      career:
        "nỗ lực có tạo ra kỹ năng, thu nhập, trách nhiệm rõ hoặc cơ hội phát triển cụ thể hay không",
      study:
        "lịch học, phương pháp và số lần ôn tập có đủ đều để tạo tiến bộ tích lũy hay không",
    },
    action: {
      love:
        "đánh giá mối quan hệ qua những cam kết nhỏ được thực hiện đều đặn, không chỉ qua lời hứa lớn",
      career:
        "chuyển mục tiêu thành mốc thời gian, nguồn lực cần có và tiêu chí hoàn thành",
      study:
        "thiết kế lịch học có thể duy trì, theo dõi tiến độ và ưu tiên luyện tập lặp lại",
    },
    boundary: {
      love:
        "không ở lại chỉ vì đã đầu tư nhiều thời gian khi mối quan hệ không còn được cùng nhau vun đắp",
      career:
        "không đánh đổi sức khỏe lâu dài để giữ một cảm giác an toàn tài chính ngắn hạn",
      study:
        "không đặt mục tiêu vượt quá nguồn lực rồi coi việc không hoàn thành là thất bại cá nhân",
    },
  },
};

const rankWisdom: Record<TarotRank, RankWisdom> = {
  ace: {
    stage: "một hạt giống hoặc khả năng mới đang hình thành",
    pressure: "cơ hội cần được bắt đầu đúng cách thay vì chỉ được hào hứng nhìn ngắm",
    question: "Bước nhỏ nhất nào có thể chứng minh cơ hội này là thật?",
  },
  two: {
    stage: "một thế cân bằng hoặc lựa chọn đang được đặt ra",
    pressure: "việc trì hoãn lựa chọn cũng đang tạo ra một kết quả",
    question: "Bạn đang cố giữ cả hai phía vì cần thêm thời gian, hay vì sợ chấp nhận cái giá của lựa chọn?",
  },
  three: {
    stage: "năng lượng đang mở rộng và cần sự phối hợp",
    pressure: "tiến triển phụ thuộc vào việc kết nối đúng người, đúng nguồn lực hoặc đúng phản hồi",
    question: "Bạn cần hợp tác, xin phản hồi hay điều chỉnh vai trò ở đâu?",
  },
  four: {
    stage: "một cấu trúc đang được giữ ổn định",
    pressure: "sự an toàn có thể trở thành trì trệ nếu được bảo vệ quá chặt",
    question: "Điều bạn đang giữ mang lại nền tảng hay chỉ giúp tránh thay đổi?",
  },
  five: {
    stage: "một điểm va chạm đang làm lộ ra điều không còn cân bằng",
    pressure: "xung đột cần được hiểu trước khi cố khôi phục trạng thái cũ",
    question: "Mất mát hoặc bất đồng này đang chỉ ra nhu cầu nào chưa được đáp ứng?",
  },
  six: {
    stage: "một quá trình điều chỉnh, trao đổi hoặc chuyển tiếp đang diễn ra",
    pressure: "sự hài hòa chỉ bền khi cho và nhận không lệch nhau quá lâu",
    question: "Bạn đang tiến về phía cân bằng thật sự hay chỉ tạm làm dịu vấn đề?",
  },
  seven: {
    stage: "một phép thử về chiến lược, niềm tin hoặc sức bền đang xuất hiện",
    pressure: "không phải mọi khó khăn đều cần đối đầu theo cùng một cách",
    question: "Điều gì cần kiên trì và điều gì cần thay đổi chiến lược?",
  },
  eight: {
    stage: "năng lượng đang bước vào giai đoạn tăng tốc, rèn luyện hoặc bị siết chặt",
    pressure: "thói quen lặp lại đang quyết định bạn tiến lên hay tự giới hạn mình",
    question: "Mẫu hành động nào đang được lặp lại đủ nhiều để tạo thành kết quả?",
  },
  nine: {
    stage: "một chu kỳ đang gần chạm ngưỡng trưởng thành hoặc cạn sức",
    pressure: "bạn cần phân biệt sự bền bỉ với việc cố chịu đựng quá lâu",
    question: "Bạn đang bảo vệ thành quả hay đang phòng thủ vì sợ mất kiểm soát?",
  },
  ten: {
    stage: "một chu kỳ đang hoàn tất và bộc lộ toàn bộ hệ quả",
    pressure: "thành quả hoặc gánh nặng cần được nhìn nhận trọn vẹn trước khi bước sang vòng mới",
    question: "Điều gì cần hoàn tất, chia sẻ hoặc buông xuống để bạn không mang nó sang giai đoạn tiếp theo?",
  },
  page: {
    stage: "một thông tin, sự tò mò hoặc vai trò học hỏi đang mở ra",
    pressure: "sự non kinh nghiệm cần được bù bằng thái độ quan sát và kiểm chứng",
    question: "Bạn cần học thêm điều gì trước khi tự tin kết luận?",
  },
  knight: {
    stage: "một nguồn lực đang muốn tiến nhanh và theo đuổi mục tiêu",
    pressure: "tốc độ cần được điều chỉnh để không làm mất hướng hoặc bỏ qua hậu quả",
    question: "Bạn đang tiến tới điều mình chọn hay chỉ đang bị quán tính kéo đi?",
  },
  queen: {
    stage: "năng lực trưởng thành từ bên trong đang cần được tin cậy",
    pressure: "sự vững vàng không đồng nghĩa với phải ôm mọi trách nhiệm một mình",
    question: "Bạn có thể dẫn dắt tình huống bằng phẩm chất nào mà không đánh mất ranh giới?",
  },
  king: {
    stage: "quyền quyết định và trách nhiệm với kết quả đang được nhấn mạnh",
    pressure: "sự kiểm soát chỉ có giá trị khi đi cùng công bằng và khả năng chịu trách nhiệm",
    question: "Quyết định nào thể hiện sự trưởng thành thay vì chỉ thể hiện quyền lực?",
  },
};

const majorWisdom: Record<string, CardWisdom> = {
  "the-fool": {
    need: "cho phép một khởi đầu mới được thử nghiệm",
    shadow: "nhầm tự do với việc không cần chuẩn bị hoặc chịu trách nhiệm",
    agency: "bước đi với sự cởi mở nhưng kiểm tra rủi ro căn bản",
    question: "Bạn đang tiến về điều mới vì tò mò lành mạnh, hay đang rời hiện tại để né một điều khó đối diện?",
  },
  "the-magician": {
    need: "gom nguồn lực và biến ý định thành hành động",
    shadow: "phân tán năng lực hoặc dùng sự tự tin để che phần chưa sẵn sàng",
    agency: "chọn một mục tiêu có thể đo lường và dùng đúng công cụ mình đang có",
    question: "Bạn đang thiếu khả năng thật sự, hay chỉ chưa tập trung đủ lâu vào một hướng?",
  },
  "the-high-priestess": {
    need: "lùi lại để nghe điều tinh tế và chưa được nói ra",
    shadow: "đọc nỗi sợ hoặc mong muốn cá nhân thành trực giác",
    agency: "giữ im lặng đủ để quan sát nhưng vẫn tìm dữ kiện trước khi kết luận",
    question: "Cảm nhận nào lặp lại trong bạn, và dữ kiện nào đang ủng hộ hoặc bác bỏ cảm nhận đó?",
  },
  "the-empress": {
    need: "nuôi dưỡng điều có tiềm năng bằng sự chăm sóc ổn định",
    shadow: "cho đi quá mức để tìm cảm giác được cần đến",
    agency: "chăm sóc bản thân và đầu tư vào điều có khả năng lớn lên lành mạnh",
    question: "Điều bạn đang nuôi dưỡng có nuôi dưỡng lại bạn hay không?",
  },
  "the-emperor": {
    need: "tạo cấu trúc, giới hạn và trách nhiệm rõ ràng",
    shadow: "biến nhu cầu an toàn thành kiểm soát cứng nhắc",
    agency: "đặt nguyên tắc đủ chắc để bảo vệ điều quan trọng nhưng vẫn để thực tế lên tiếng",
    question: "Giới hạn nào đang bảo vệ bạn, và giới hạn nào đang giữ bạn trong nỗi sợ?",
  },
  "the-hierophant": {
    need: "dựa vào tri thức, giá trị hoặc khuôn khổ đã được kiểm chứng",
    shadow: "tuân theo chỉ vì sợ khác biệt hoặc phản đối chỉ để chứng minh tự do",
    agency: "giữ điều còn giá trị và chủ động xem lại điều không còn phù hợp",
    question: "Niềm tin nào đang thật sự dẫn đường, và niềm tin nào bạn chỉ đang kế thừa?",
  },
  "the-lovers": {
    need: "đưa ra lựa chọn phù hợp với giá trị và chất lượng kết nối",
    shadow: "để sức hút hoặc nhu cầu được công nhận quyết định thay mình",
    agency: "làm rõ điều mỗi bên coi trọng trước khi tiếp tục cam kết",
    question: "Lựa chọn nào khiến lời nói, giá trị và hành động của bạn thống nhất với nhau hơn?",
  },
  "the-chariot": {
    need: "chọn hướng và điều khiển những lực kéo trái chiều",
    shadow: "cố tiến lên bằng ý chí trong khi phần bên trong chưa đồng thuận",
    agency: "xác định đích đến rồi giữ tốc độ phù hợp với khả năng kiểm soát",
    question: "Bạn đang làm chủ hướng đi hay chỉ đang cố đi nhanh để không phải do dự?",
  },
  strength: {
    need: "đáp lại áp lực bằng bản lĩnh mềm và sự tự chủ",
    shadow: "ép bản thân phải mạnh đến mức phủ nhận tổn thương hoặc mệt mỏi",
    agency: "điều chỉnh phản ứng thay vì cố áp chế cảm xúc",
    question: "Sức mạnh lúc này nằm ở việc tiến lên, kiên nhẫn hay dám thừa nhận giới hạn?",
  },
  "the-hermit": {
    need: "tạo khoảng lặng để tìm lại tiếng nói bên trong",
    shadow: "thu mình quá lâu và gọi sự né tránh là độc lập",
    agency: "giảm tiếng ồn bên ngoài nhưng giữ một kênh hỗ trợ đáng tin",
    question: "Bạn đang cần yên tĩnh để hiểu mình, hay đang trốn một cuộc đối thoại cần thiết?",
  },
  "wheel-of-fortune": {
    need: "nhận ra chu kỳ và thích nghi với điều đang chuyển động",
    shadow: "phó mặc cho vận may hoặc cố kiểm soát thứ nằm ngoài tầm tay",
    agency: "phân biệt phần có thể chuẩn bị với phần cần linh hoạt đón nhận",
    question: "Mẫu hình nào đang quay lại, và lần này bạn có thể phản ứng khác ở đâu?",
  },
  justice: {
    need: "đặt sự thật, trách nhiệm và tính công bằng vào trung tâm",
    shadow: "chỉ chọn dữ kiện có lợi cho mình hoặc tự xét xử bản thân quá khắt khe",
    agency: "đánh giá cả nguyên nhân lẫn hậu quả trước khi quyết định",
    question: "Nếu tạm gác mong muốn sang một bên, dữ kiện đang nói điều gì?",
  },
  "the-hanged-man": {
    need: "tạm dừng để đổi góc nhìn và hiểu cái giá của sự chờ đợi",
    shadow: "kéo dài trạng thái lửng lơ dù không còn nhận được hiểu biết mới",
    agency: "đặt giới hạn cho thời gian chờ và xác định điều cần thay đổi trong cách nhìn",
    question: "Sự tạm dừng này đang giúp bạn sáng rõ hơn hay chỉ giúp trì hoãn lựa chọn?",
  },
  death: {
    need: "khép lại điều đã hết vai trò để tạo chỗ cho cấu trúc mới",
    shadow: "giữ một chu kỳ cũ chỉ vì sợ khoảng trống sau kết thúc",
    agency: "gọi đúng tên điều cần kết thúc và chuyển đổi theo từng bước có thể chịu được",
    question: "Điều gì đã kết thúc về bản chất dù hình thức của nó vẫn còn tồn tại?",
  },
  temperance: {
    need: "điều hòa các cực và xây một nhịp tiến triển bền",
    shadow: "sống theo kiểu lúc quá mức, lúc buông hoàn toàn",
    agency: "điều chỉnh liều lượng, kỳ vọng và tốc độ trước khi cố đi xa hơn",
    question: "Điều gì cần được giảm bớt và điều gì cần được bổ sung để bạn trở lại cân bằng?",
  },
  "the-devil": {
    need: "nhận diện sự ràng buộc và lấy lại quyền lựa chọn",
    shadow: "hợp lý hóa một mô hình không lành mạnh vì nó quen thuộc hoặc hấp dẫn",
    agency: "gọi đúng tên điều đang giữ mình lại và cắt một mắt xích cụ thể",
    question: "Bạn đang thật sự không có lựa chọn, hay lựa chọn là điều khiến bạn sợ phải trả giá?",
  },
  "the-tower": {
    need: "để sự thật phá vỡ cấu trúc vốn đã không còn vững",
    shadow: "phủ nhận dấu hiệu cảnh báo cho đến khi thay đổi trở nên dữ dội hơn",
    agency: "ưu tiên an toàn, tiếp nhận thông tin mới và xây lại trên nền tảng thật",
    question: "Điều gì đang sụp đổ vì nó sai, và điều gì chỉ đang thay đổi hình dạng?",
  },
  "the-star": {
    need: "khôi phục niềm tin bằng sự chữa lành và định hướng chân thành",
    shadow: "biến hy vọng thành việc chờ đợi thụ động",
    agency: "nuôi hy vọng bằng một thói quen hoặc hành động nhỏ có thật",
    question: "Điều gì giúp bạn tin lại mà không buộc mình phải phủ nhận phần đang đau?",
  },
  "the-moon": {
    need: "đi chậm trong vùng chưa rõ và phân biệt trực giác với nỗi sợ",
    shadow: "để sự mơ hồ tạo ra những kịch bản ngày càng xa dữ kiện",
    agency: "trì hoãn kết luận, tìm thêm thông tin và chăm sóc trạng thái tinh thần",
    question: "Bạn đang phản ứng với điều đã xảy ra, hay với điều bạn sợ có thể xảy ra?",
  },
  "the-sun": {
    need: "đón nhận sự rõ ràng, sức sống và điều có thể được nhìn thấy công khai",
    shadow: "lạc quan quá nhanh hoặc bỏ qua chi tiết vì muốn giữ cảm giác tốt",
    agency: "ghi nhận điều tích cực nhưng tiếp tục nhìn vào tính nhất quán",
    question: "Điều gì đang trở nên rõ ràng đến mức bạn không còn cần tự thuyết phục mình?",
  },
  judgement: {
    need: "nhìn lại toàn cảnh và trả lời một lời gọi trưởng thành hơn",
    shadow: "mắc kẹt trong tự phán xét hoặc chờ người khác tha thứ thay cho việc thay đổi",
    agency: "rút bài học, chịu trách nhiệm và chọn cách sống khác với mẫu cũ",
    question: "Sau tất cả những gì đã biết, bạn còn có thể tiếp tục giả vờ rằng mình chưa biết điều gì?",
  },
  "the-world": {
    need: "hoàn tất một chu kỳ và tích hợp điều đã học",
    shadow: "không cho phép mình khép lại vì vẫn muốn mọi chi tiết phải hoàn hảo",
    agency: "công nhận chặng đường, hoàn tất phần còn lại và bước sang vòng mới có ý thức",
    question: "Điều gì đã đủ trọn vẹn để bạn có thể khép lại mà không phủ nhận giá trị của nó?",
  },
};

const supportiveElements = new Set([
  "fire-air",
  "air-fire",
  "water-earth",
  "earth-water",
]);

const challengingElements = new Set([
  "fire-water",
  "water-fire",
  "air-earth",
  "earth-air",
]);

function stableHash(value: string): number {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return Math.abs(hash >>> 0);
}

function pick<T>(options: readonly T[], key: string): T {
  return options[stableHash(key) % options.length];
}

function lowerFirst(value: string): string {
  if (!value) return value;
  return `${value.charAt(0).toLocaleLowerCase("vi-VN")}${value.slice(1)}`;
}

function joinSentences(...sentences: Array<string | undefined>): string {
  return sentences
    .filter((sentence): sentence is string => Boolean(sentence?.trim()))
    .map((sentence) => {
      const clean = sentence.trim();
      const normalized = `${clean.charAt(0).toLocaleUpperCase("vi-VN")}${clean.slice(1)}`;
      return /[.!?…]$/u.test(normalized)
        ? normalized
        : `${normalized}.`;
    })
    .join(" ");
}

function uniqueSentences(sentences: string[]): string[] {
  return [...new Set(sentences.map((item) => item.trim()).filter(Boolean))];
}

function toneScore(tone: MeaningTone): number {
  if (tone === "positive") return 1;
  if (tone === "challenging") return -1;
  return 0;
}

function getOverallTone(cards: InterpretedCard[]): MeaningTone {
  const score = cards.reduce(
    (total, card) => total + toneScore(card.tone),
    0,
  );

  const threshold = cards.length === 1 ? 1 : Math.ceil(cards.length / 3);

  if (score >= threshold) return "positive";
  if (score <= -threshold) return "challenging";
  return "balanced";
}

function getCardWisdom(card: TarotCard): CardWisdom {
  if (card.arcana === "major") {
    return (
      majorWisdom[card.id] ?? {
        need: "nhìn tình huống ở tầng ý nghĩa và lựa chọn sâu hơn",
        shadow: "để một khuôn mẫu cũ quyết định thay mình",
        agency: "chọn phản ứng phù hợp với giá trị và thực tế hiện tại",
        question: "Điều gì trong tình huống này đang mời bạn trưởng thành hơn?",
      }
    );
  }

  if (card.suit) return suitWisdom[card.suit];

  return {
    need: "nhìn rõ điều đang diễn ra",
    shadow: "phản ứng theo quán tính",
    agency: "chậm lại và chọn một bước có thể kiểm chứng",
    question: "Điều gì cần được nhìn rõ hơn trước khi bạn quyết định?",
  };
}

function getRankWisdom(card: TarotCard): RankWisdom | undefined {
  return card.rank ? rankWisdom[card.rank] : undefined;
}

function getCardElement(card: TarotCard): TarotElement | undefined {
  if (card.element) return card.element;

  if (!card.suit) return undefined;

  const suitElements: Record<TarotSuit, TarotElement> = {
    wands: "fire",
    cups: "water",
    swords: "air",
    pentacles: "earth",
  };

  return suitElements[card.suit];
}

function classifyPairRelation(
  from: InterpretedCard,
  to: InterpretedCard,
): PairRelation {
  const fromCard = from.drawn.card;
  const toCard = to.drawn.card;

  if (fromCard.arcana === "major" && toCard.arcana === "minor") {
    return "grounds";
  }

  if (fromCard.arcana === "minor" && toCard.arcana === "major") {
    return "redirects";
  }

  if (fromCard.suit && fromCard.suit === toCard.suit) {
    return from.tone === to.tone ? "amplifies" : "challenges";
  }

  const fromElement = getCardElement(fromCard);
  const toElement = getCardElement(toCard);

  if (fromElement && toElement) {
    const key = `${fromElement}-${toElement}`;

    if (supportiveElements.has(key)) return "supports";
    if (challengingElements.has(key)) return "challenges";
  }

  if (
    from.drawn.orientation !== to.drawn.orientation ||
    Math.abs(toneScore(from.tone) - toneScore(to.tone)) >= 2
  ) {
    return "redirects";
  }

  return "supports";
}

function relationSentence(
  from: InterpretedCard,
  to: InterpretedCard,
  key: string,
): string {
  const relation = classifyPairRelation(from, to);
  const fromName = from.drawn.card.vietnameseName;
  const toName = to.drawn.card.vietnameseName;

  const variants: Record<PairRelation, readonly string[]> = {
    amplifies: [
      `${fromName} và ${toName} cùng nhấn mạnh một dòng năng lượng, vì vậy đây không còn là chi tiết phụ mà là mẫu hình cần được nhìn thẳng`,
      `${toName} tiếp tục khuếch đại điều ${fromName} đã mở ra; chủ đề này có xu hướng lặp lại cho đến khi cách phản ứng thay đổi`,
    ],
    supports: [
      `${toName} tiếp nhận và phát triển điều ${fromName} đã đặt nền, tạo nên một mạch chuyển tương đối liền`,
      `Năng lượng của ${fromName} không đứng riêng lẻ; ${toName} cho thấy nó đang được chuyển thành một nhu cầu hoặc lựa chọn cụ thể hơn`,
    ],
    challenges: [
      `${fromName} và ${toName} kéo theo hai nhu cầu khác nhau; chính độ căng này là nơi tình huống dễ mắc lại`,
      `${toName} không đơn thuần tiếp nối ${fromName} mà đặt nó trước một mâu thuẫn cần được giải quyết thay vì né tránh`,
    ],
    redirects: [
      `${toName} làm đổi hướng điều ${fromName} đã tạo ra, cho thấy cách cũ khó còn đưa bạn tới kết quả mong muốn`,
      `Giữa ${fromName} và ${toName} có một bước chuyển rõ: điều từng có tác dụng đang cần được nhìn hoặc xử lý theo cách khác`,
    ],
    grounds: [
      `${toName} kéo thông điệp lớn của ${fromName} về đời sống thực tế, nơi lựa chọn cần được chứng minh bằng hành động`,
      `${fromName} đặt ra bài học, còn ${toName} cho thấy bài học ấy phải được thể hiện qua thói quen, lời nói hoặc quyết định cụ thể`,
    ],
  };

  return pick(variants[relation], `${key}-${fromName}-${toName}`);
}

function buildIdentity(item: DrawnCard): string {
  const { card, orientation } = item;
  const direction = orientation === "upright" ? "xuôi" : "ngược";

  if (card.arcana === "major") {
    return `${card.vietnameseName} (${card.name}) là lá ${
      card.romanNumeral ?? card.number
    } thuộc Ẩn Chính. Ở trạng thái ${direction}, lá này thường chạm tới một bài học, lựa chọn hoặc bước chuyển có ý nghĩa vượt ra ngoài một sự kiện nhất thời.`;
  }

  const rank = card.rank ? rankNames[card.rank] : "một lá";
  const suit = card.suit ? suitNames[card.suit] : "Ẩn Phụ";

  return `${card.vietnameseName} (${card.name}) là ${rank} thuộc bộ ${suit}. Khi xuất hiện ${direction}, lá bài phản ánh cách một nhu cầu hoặc mẫu hành động đang biểu hiện trong đời sống hằng ngày.`;
}

function buildContextMeaning(
  item: DrawnCard,
  category: TarotCategory,
  coreMeaning: string,
): string {
  const { card, orientation } = item;
  const wisdom = getCardWisdom(card);
  const orientationNuance =
    orientation === "upright"
      ? `Năng lượng đang có cơ hội biểu hiện trực tiếp, nhưng vẫn cần được đặt trong thực tế.`
      : `Lá ngược không tự động có nghĩa là xấu; nó thường cho thấy năng lượng đang bị chặn, bị đẩy vào bên trong hoặc bị sử dụng quá mức.`;

  if (card.arcana === "major") {
    return joinSentences(
      `Trong chủ đề ${categoryNames[category]}, ${lowerFirst(coreMeaning)}`,
      `Điểm sâu hơn nằm ở nhu cầu ${wisdom.need}, đồng thời tránh ${wisdom.shadow}`,
      orientationNuance,
    );
  }

  if (!card.suit) {
    return joinSentences(
      `Trong chủ đề ${categoryNames[category]}, ${lowerFirst(coreMeaning)}`,
      orientationNuance,
    );
  }

  return joinSentences(
    `Trong chủ đề ${categoryNames[category]}, ${lowerFirst(coreMeaning)}`,
    `Bộ ${suitNames[card.suit]} đưa trọng tâm về ${suitContext[category][card.suit]}`,
    orientationNuance,
  );
}

function buildPositionMeaning(
  position: SpreadPosition,
  coreMeaning: string,
): string {
  return joinSentences(
    `Ở vị trí “${position.name}”, lá bài trả lời câu hỏi: ${lowerFirst(position.description)}`,
    coreMeaning,
  );
}

function buildRoleInsight(
  item: DrawnCard,
  spread: SpreadType,
  index: number,
): string {
  const wisdom = getCardWisdom(item.card);
  const rank = getRankWisdom(item.card);
  const rankLayer = rank ? ` ${rank.stage}; ${rank.pressure}.` : "";

  if (spread === 1) {
    return `Lá này không cần được đọc như một lời dự báo dài hạn. Nó đang soi vào nhu cầu ${wisdom.need} và nhắc bạn ${wisdom.agency}.${rankLayer}`;
  }

  if (spread === 3) {
    const role = [
      `Lá đầu tiên cho thấy điều đã hình thành không chỉ là ký ức; nó vẫn đang ảnh hưởng đến cách bạn phản ứng. Nhu cầu nằm ở việc ${wisdom.need}.`,
      `Lá trung tâm là nút thắt của trải bài. Điều đang cần được xử lý không phải mọi khả năng cùng lúc, mà là cách bạn ${wisdom.agency}.`,
      `Lá cuối mô tả xu hướng, không phải phán quyết. Hướng đi có thể đổi khi bạn nhận ra nguy cơ ${wisdom.shadow} và lựa chọn phản ứng khác.`,
    ][index];

    return joinSentences(role, rankLayer);
  }

  const roles = [
    `Lá này mô tả bề mặt của tình huống: điều đang hiện diện đủ rõ để bạn cảm nhận hoặc quan sát. Nhu cầu nổi bật là ${wisdom.need}.`,
    `Lá này phản ánh lăng kính bạn đang dùng để hiểu vấn đề. Lăng kính ấy có thể hữu ích, nhưng cần tránh ${wisdom.shadow}.`,
    `Ở tầng gốc rễ, lá bài chỉ ra một động lực sâu hơn: ${wisdom.need}. Đây có thể là phần chưa được thừa nhận đầy đủ.`,
    `Ở vị trí trở ngại, mặt bóng của lá trở nên quan trọng: ${wisdom.shadow}. Đây là phản ứng dễ khiến tình huống lặp lại.`,
    `Lá này đại diện phần thực tế không hoàn toàn nằm trong quyền kiểm soát của bạn. Hãy quan sát nó thay vì cố diễn giải theo mong muốn.`,
    `Đây là lá trả lại quyền chủ động. Hướng phù hợp nhất là ${wisdom.agency}.`,
    `Lá cuối là xu hướng được tạo bởi toàn bộ mạch trước đó. Nó có thể thay đổi nếu điểm trở ngại và lá lời khuyên được xử lý khác đi.`,
  ][index];

  return joinSentences(roles, rankLayer);
}

function buildSignal(
  item: DrawnCard,
  tone: MeaningTone,
): string {
  const keywords = item.card.keywords.slice(0, 3).join(", ");
  const wisdom = getCardWisdom(item.card);

  if (tone === "positive") {
    return `Tín hiệu thuận lợi nằm ở khả năng ${wisdom.need}. Các từ khóa ${keywords} chỉ trở thành kết quả tích cực khi được nâng đỡ bằng hành động nhất quán.`;
  }

  if (tone === "challenging") {
    return `Điểm cần thận trọng không phải bản thân lá bài, mà là nguy cơ ${wisdom.shadow}. Các chủ đề ${keywords} đang cần được làm rõ trước khi đi xa hơn.`;
  }

  return `Lá bài giữ một thế cân bằng giữa cơ hội và điều kiện. Trọng tâm xoay quanh ${keywords}; cách bạn sử dụng quyền lựa chọn sẽ quan trọng hơn việc cố đoán một kết quả cố định.`;
}

function buildPracticalFocus(
  item: DrawnCard,
  category: TarotCategory,
  baseAdvice: string,
): string {
  const wisdom = getCardWisdom(item.card);

  if (item.card.suit) {
    return joinSentences(
      baseAdvice,
      suitWisdom[item.card.suit].action[category],
    );
  }

  return joinSentences(
    baseAdvice,
    `Trong thực tế, hãy ${wisdom.agency}`,
    categoryGrounding[category].verification,
  );
}

function buildReflectionQuestion(item: DrawnCard): string {
  const wisdom = getCardWisdom(item.card);
  const rank = getRankWisdom(item.card);

  if (!rank) return wisdom.question;

  return pick(
    [wisdom.question, rank.question],
    `${item.card.id}-${item.orientation}-reflection`,
  );
}

function dominantSuit(
  cards: InterpretedCard[],
): [TarotSuit, number] | undefined {
  const counts = new Map<TarotSuit, number>();

  cards.forEach(({ drawn }) => {
    if (!drawn.card.suit) return;
    counts.set(
      drawn.card.suit,
      (counts.get(drawn.card.suit) ?? 0) + 1,
    );
  });

  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
}

function repeatedRankInsight(cards: InterpretedCard[]): string | undefined {
  const counts = new Map<TarotRank, number>();

  cards.forEach(({ drawn }) => {
    if (!drawn.card.rank) return;
    counts.set(
      drawn.card.rank,
      (counts.get(drawn.card.rank) ?? 0) + 1,
    );
  });

  const repeated = [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])[0];

  if (!repeated) return undefined;

  const [rank, count] = repeated;
  return `${count} lá cùng cấp ${rankNames[rank]} cho thấy trải bài đang lặp lại một giai đoạn phát triển: ${rankWisdom[rank].stage}.`;
}

function missingSuitInsight(
  cards: InterpretedCard[],
  category: TarotCategory,
): string | undefined {
  if (cards.length < 7) return undefined;

  const minorCards = cards.filter(
    ({ drawn }) => drawn.card.arcana === "minor",
  );

  if (minorCards.length < 4) return undefined;

  const presentSuits = new Set(
    minorCards
      .map(({ drawn }) => drawn.card.suit)
      .filter((suit): suit is TarotSuit => Boolean(suit)),
  );

  const missing = (
    ["wands", "cups", "swords", "pentacles"] as TarotSuit[]
  ).find((suit) => !presentSuits.has(suit));

  if (!missing) return undefined;

  return `Sự vắng mặt của bộ ${suitNames[missing]} không phải dấu hiệu xấu, nhưng cho thấy trải bài ít nhấn mạnh ${suitContext[category][missing]}; đây có thể là phần cần được bổ sung khi bạn kiểm chứng tình huống.`;
}

function buildEnergyInsight(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): string {
  const majorCount = cards.filter(
    ({ drawn }) => drawn.card.arcana === "major",
  ).length;
  const reversedCount = cards.filter(
    ({ drawn }) => drawn.orientation === "reversed",
  ).length;
  const courtCount = cards.filter(({ drawn }) =>
    ["page", "knight", "queen", "king"].includes(
      drawn.card.rank ?? "",
    ),
  ).length;

  if (spread === 1) {
    const only = cards[0];
    const card = only.drawn.card;
    const orientation = only.drawn.orientation;

    if (card.arcana === "major") {
      return joinSentences(
        `Việc rút một lá Ẩn Chính cho thấy thông điệp hôm nay nên được nhìn như một lời mời thay đổi cách hiểu hoặc cách lựa chọn, không chỉ như phản ứng với một sự kiện nhỏ`,
        orientation === "reversed"
          ? `Trạng thái ngược nhấn mạnh phần đang bị giữ bên trong hoặc chưa được dùng theo cách lành mạnh`
          : `Trạng thái xuôi cho thấy năng lượng đã đủ rõ để được chuyển thành hành động`,
      );
    }

    if (card.suit) {
      return `Bộ ${suitNames[card.suit]} đưa toàn bộ lời đọc về ${suitContext[category][card.suit]}. Đây là nơi bạn nên quan sát thực tế thay vì cố tìm thêm nhiều dấu hiệu bên ngoài.`;
    }
  }

  const insights: string[] = [];

  if (majorCount >= Math.ceil(cards.length / 2)) {
    insights.push(
      `${majorCount}/${cards.length} lá thuộc Ẩn Chính. Trải bài nghiêng về một bài học hoặc bước chuyển trong cách bạn lựa chọn, thay vì chỉ mô tả các sự kiện rời rạc.`,
    );
  } else if (majorCount > 0) {
    insights.push(
      `${majorCount} lá Ẩn Chính đóng vai trò như những điểm nhấn: chúng nâng một vấn đề đời thường thành câu hỏi sâu hơn về giá trị, trách nhiệm hoặc hướng đi.`,
    );
  }

  const dominant = dominantSuit(cards);
  if (dominant && dominant[1] >= (spread === 3 ? 2 : 3)) {
    insights.push(
      `Bộ ${suitNames[dominant[0]]} xuất hiện ${dominant[1]} lần, vì vậy tín hiệu rõ nhất nằm ở ${suitContext[category][dominant[0]]}.`,
    );
  }

  if (reversedCount >= Math.ceil(cards.length / 2)) {
    insights.push(
      `${reversedCount}/${cards.length} lá ngược cho thấy phần lớn áp lực đang vận hành bên trong: điều chưa nói, năng lượng bị chặn hoặc một cách phản ứng cần được điều chỉnh. Lá ngược không đồng nghĩa với kết quả tiêu cực cố định.`,
    );
  }

  if (courtCount >= 2) {
    insights.push(
      `${courtCount} lá Hoàng Gia nhấn mạnh cách hành xử, vai trò hoặc mức độ trưởng thành của con người trong tình huống. Không nên vội gán mỗi lá cho một người cụ thể nếu chưa có hành động thực tế để kiểm chứng.`,
    );
  }

  const repeatedRank = repeatedRankInsight(cards);
  if (repeatedRank) insights.push(repeatedRank);

  const missingSuit = missingSuitInsight(cards, category);
  if (missingSuit) insights.push(missingSuit);

  return (
    insights.slice(0, 3).join(" ") ||
    "Các nhóm năng lượng phân bố tương đối đều. Trải bài không bị một bộ hoặc một chiều cảm xúc duy nhất chi phối, vì vậy cần đọc cả cơ hội lẫn điều kiện đi kèm."
  );
}

function buildHeadline(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): string {
  if (spread === 1) {
    const only = cards[0];
    const wisdom = getCardWisdom(only.drawn.card);

    return `${only.drawn.card.vietnameseName} nhắc bạn ${wisdom.agency}, thay vì ${wisdom.shadow}.`;
  }

  if (spread === 3) {
    const [past, present, future] = cards;
    const presentWisdom = getCardWisdom(present.drawn.card);

    return `Nền cũ từ ${past.drawn.card.vietnameseName} vẫn đang ảnh hưởng, nhưng nút thắt thật sự nằm ở ${present.drawn.card.vietnameseName}: bạn cần ${presentWisdom.agency} thay vì ${presentWisdom.shadow}. ${future.drawn.card.vietnameseName} là xu hướng có thể hình thành từ lựa chọn đó.`;
  }

  const [, , root, obstacle, , advice] = cards;
  const rootWisdom = getCardWisdom(root.drawn.card);
  const obstacleWisdom = getCardWisdom(obstacle.drawn.card);
  const adviceWisdom = getCardWisdom(advice.drawn.card);

  return `Bên dưới câu chuyện ${categoryNames[category]}, gốc rễ nằm ở nhu cầu ${rootWisdom.need}, nhưng tình huống dễ mắc lại khi bạn ${obstacleWisdom.shadow}. Điểm bước ngoặt là ${adviceWisdom.agency}.`;
}

function buildSingleCardSections(
  card: InterpretedCard,
  category: TarotCategory,
): InsightSection[] {
  const wisdom = getCardWisdom(card.drawn.card);
  const rank = getRankWisdom(card.drawn.card);
  const suit = card.drawn.card.suit;

  const message = joinSentences(
    `${card.drawn.card.vietnameseName} xuất hiện như một lời chỉ dẫn cho hiện tại: ${card.coreMeaning}`,
    `Điểm sâu hơn không nằm ở việc đoán điều sắp xảy ra, mà ở nhu cầu ${wisdom.need}`,
  );

  const seeClearly = joinSentences(
    `Bạn cần phân biệt giữa ${wisdom.need} và nguy cơ ${wisdom.shadow}`,
    rank ? `Ở cấp độ của lá bài, ${rank.stage}; ${rank.pressure}` : undefined,
    categoryGrounding[category].truth,
  );

  const presentAdvice = joinSentences(
    card.practicalFocus,
    suit ? `Hãy quan sát ${suitWisdom[suit].evidence[category]}` : undefined,
  );

  const caution = joinSentences(
    card.warning,
    suit ? suitWisdom[suit].boundary[category] : categoryGrounding[category].boundary,
  );

  return [
    {
      id: "message-now",
      title: "Thông điệp lúc này",
      content: message,
      emphasis: "violet",
    },
    {
      id: "see-clearly",
      title: "Điều bạn cần nhìn rõ",
      content: seeClearly,
      emphasis: "gold",
    },
    {
      id: "present-advice",
      title: "Lời khuyên cho hiện tại",
      content: presentAdvice,
    },
    {
      id: "caution",
      title: "Điều cần cẩn trọng",
      content: caution,
      emphasis: "caution",
    },
  ];
}

function buildThreeCardNarrative(cards: InterpretedCard[]): string {
  const [past, present, future] = cards;
  const firstLink = relationSentence(past, present, "three-first");
  const secondLink = relationSentence(present, future, "three-second");
  const presentWisdom = getCardWisdom(present.drawn.card);

  return joinSentences(
    `${past.drawn.card.vietnameseName} cho thấy nền cũ vẫn còn tác động: ${lowerFirst(past.coreMeaning)}`,
    firstLink,
    `Ở trung tâm, ${present.drawn.card.vietnameseName} đưa vấn đề về nhu cầu ${presentWisdom.need}, đồng thời cảnh báo nguy cơ ${presentWisdom.shadow}`,
    secondLink,
    `${future.drawn.card.vietnameseName} vì vậy nên được đọc như hướng đang hình thành, không phải kết quả đã được quyết định`,
  );
}

function buildThreeCardSections(
  cards: InterpretedCard[],
  category: TarotCategory,
): InsightSection[] {
  const [past, present, future] = cards;
  const pastWisdom = getCardWisdom(past.drawn.card);
  const presentWisdom = getCardWisdom(present.drawn.card);
  const futureWisdom = getCardWisdom(future.drawn.card);

  const narrative = buildThreeCardNarrative(cards);

  const centralTension = joinSentences(
    `Mâu thuẫn trung tâm nằm giữa nhu cầu ${pastWisdom.need} và yêu cầu hiện tại phải ${presentWisdom.agency}`,
    `Nếu vẫn phản ứng từ nguy cơ ${presentWisdom.shadow}, bạn có thể vô tình giữ nguyên điều mình đang muốn thay đổi`,
  );

  const verification = joinSentences(
    categoryGrounding[category].verification,
    future.drawn.card.suit
      ? `Với ${future.drawn.card.vietnameseName}, tín hiệu nên theo dõi là ${suitWisdom[future.drawn.card.suit].evidence[category]}`
      : `Với ${future.drawn.card.vietnameseName}, hãy kiểm chứng xem thực tế có đang tạo điều kiện để ${futureWisdom.need} hay không`,
    `Mọi suy luận về động cơ của người khác chỉ nên được xem là khả năng cho đến khi có lời nói và hành động rõ ràng`,
  );

  const synthesis = joinSentences(
    `Trải bài không yêu cầu bạn xóa bỏ ảnh hưởng của quá khứ; nó yêu cầu bạn ngừng để quá khứ tự động viết tiếp hiện tại`,
    `Điểm trưởng thành nằm ở việc ${presentWisdom.agency}, từ đó tạo điều kiện để ${futureWisdom.need}`,
  );

  return [
    {
      id: "three-flow",
      title: "Mạch phát triển giữa ba lá",
      content: narrative,
      emphasis: "violet",
    },
    {
      id: "three-tension",
      title: "Mâu thuẫn trung tâm",
      content: centralTension,
      emphasis: "gold",
    },
    {
      id: "three-verification",
      title: "Điều cần tự kiểm chứng",
      content: verification,
    },
    {
      id: "three-synthesis",
      title: "Điểm mấu chốt",
      content: synthesis,
    },
  ];
}

function buildSevenCardSections(
  cards: InterpretedCard[],
  category: TarotCategory,
): InsightSection[] {
  const [current, conscious, root, obstacle, external, advice, outcome] = cards;
  const currentWisdom = getCardWisdom(current.drawn.card);
  const consciousWisdom = getCardWisdom(conscious.drawn.card);
  const rootWisdom = getCardWisdom(root.drawn.card);
  const obstacleWisdom = getCardWisdom(obstacle.drawn.card);
  const externalWisdom = getCardWisdom(external.drawn.card);
  const adviceWisdom = getCardWisdom(advice.drawn.card);
  const outcomeWisdom = getCardWisdom(outcome.drawn.card);

  const surface = joinSentences(
    `${current.drawn.card.vietnameseName} mô tả bề mặt bằng nhu cầu ${currentWisdom.need}`,
    `${conscious.drawn.card.vietnameseName} cho thấy bạn đang cố hiểu hoặc kiểm soát tình huống qua việc ${consciousWisdom.agency}`,
    relationSentence(current, conscious, "seven-surface"),
    `Lăng kính hiện tại có giá trị, nhưng chưa chắc đã phản ánh toàn bộ câu chuyện`,
  );

  const rootLayer = joinSentences(
    `Ở tầng sâu hơn, ${root.drawn.card.vietnameseName} gợi ra nhu cầu ${rootWisdom.need}`,
    `${obstacle.drawn.card.vietnameseName} cho thấy nỗi sợ hoặc phản ứng phòng thủ có thể là ${obstacleWisdom.shadow}`,
    relationSentence(root, obstacle, "seven-root"),
    `Đây là khả năng được trải bài gợi ra, không phải kết luận tuyệt đối về động cơ của bạn hoặc người khác`,
  );

  const externalReality = joinSentences(
    `${external.drawn.card.vietnameseName} đại diện phần thực tế nằm ngoài ý muốn chủ quan: ${lowerFirst(external.coreMeaning)}`,
    `Bạn có thể không kiểm soát được phần này, nhưng có thể quan sát xem hoàn cảnh có thật sự tạo điều kiện cho ${externalWisdom.need} hay không`,
    categoryGrounding[category].verification,
  );

  const repeatingPattern = joinSentences(
    relationSentence(conscious, obstacle, "seven-pattern-one"),
    relationSentence(obstacle, outcome, "seven-pattern-two"),
    `Mẫu hình dễ lặp lại là: khi nhu cầu ${rootWisdom.need} chưa được gọi đúng tên, bạn có thể phản ứng bằng cách ${obstacleWisdom.shadow}; phản ứng đó lại làm xu hướng của ${outcome.drawn.card.vietnameseName} trở nên mạnh hơn`,
  );

  const turningPoint = joinSentences(
    `${advice.drawn.card.vietnameseName} là điểm chuyển của toàn bộ trải bài`,
    `Lá này không hứa thay đổi từ bên ngoài; nó chỉ ra phần bạn có thể làm chủ: ${adviceWisdom.agency}`,
    relationSentence(advice, outcome, "seven-turning"),
    categoryGrounding[category].agency,
  );

  const trend = joinSentences(
    `${outcome.drawn.card.vietnameseName} mô tả xu hướng ${lowerFirst(outcome.coreMeaning)}`,
    `Nếu các phản ứng hiện tại không thay đổi, nguy cơ ${outcomeWisdom.shadow} có thể tiếp tục chi phối`,
    `Nếu lời khuyên được thực hành, cùng lá bài này có thể biểu hiện trưởng thành hơn qua việc ${outcomeWisdom.agency}`,
    `Vì vậy, đây là một hướng phát triển có điều kiện chứ không phải số phận cố định`,
  );

  return [
    {
      id: "seven-surface",
      title: "Bề mặt của tình huống",
      content: surface,
      emphasis: "violet",
    },
    {
      id: "seven-root",
      title: "Gốc rễ và nỗi sợ",
      content: rootLayer,
      emphasis: "gold",
    },
    {
      id: "seven-external",
      title: "Thực tế bên ngoài",
      content: externalReality,
    },
    {
      id: "seven-pattern",
      title: "Mẫu hình đang lặp lại",
      content: repeatingPattern,
      emphasis: "caution",
    },
    {
      id: "seven-turning",
      title: "Điểm bước ngoặt và quyền lựa chọn",
      content: turningPoint,
      emphasis: "gold",
    },
    {
      id: "seven-trend",
      title: "Xu hướng hiện tại",
      content: trend,
    },
  ];
}

function buildPathways(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): { currentPath?: string; intentionalPath?: string } {
  if (spread === 1) return {};

  const obstacle = spread === 3 ? cards[1] : cards[3];
  const advice = spread === 3 ? cards[1] : cards[5];
  const outcome = cards[cards.length - 1];

  const obstacleWisdom = getCardWisdom(obstacle.drawn.card);
  const adviceWisdom = getCardWisdom(advice.drawn.card);
  const outcomeWisdom = getCardWisdom(outcome.drawn.card);

  const currentPath = joinSentences(
    `Nếu bạn tiếp tục phản ứng bằng cách ${obstacleWisdom.shadow}, năng lượng của ${outcome.drawn.card.vietnameseName} có xu hướng biểu hiện qua ${outcomeWisdom.shadow}`,
    `Điều này không có nghĩa kết quả chắc chắn sẽ xấu; nó cho thấy mẫu hiện tại khó tự thay đổi nếu không có một lựa chọn mới`,
  );

  const intentionalPath = joinSentences(
    `Nếu bạn chủ động ${adviceWisdom.agency}, bạn tạo điều kiện để ${outcomeWisdom.need}`,
    categoryGrounding[category].agency,
    `Hướng này không bảo đảm mọi yếu tố bên ngoài sẽ thuận lợi, nhưng giúp quyết định của bạn rõ ràng và ít phụ thuộc vào sợ hãi hơn`,
  );

  return { currentPath, intentionalPath };
}

function chooseGuidanceCard(
  cards: InterpretedCard[],
  spread: SpreadType,
): InterpretedCard {
  if (spread === 1) return cards[0];
  if (spread === 3) return cards[1];
  return cards[5];
}

function chooseCautionCard(cards: InterpretedCard[]): InterpretedCard {
  const scored = [...cards].sort((a, b) => {
    const aScore =
      (a.tone === "challenging" ? 2 : 0) +
      (a.drawn.orientation === "reversed" ? 1 : 0);
    const bScore =
      (b.tone === "challenging" ? 2 : 0) +
      (b.drawn.orientation === "reversed" ? 1 : 0);

    return bScore - aScore;
  });

  return scored[0];
}

function buildGuidance(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): ReadingGuidance {
  const guidanceCard = chooseGuidanceCard(cards, spread);
  const cautionCard = chooseCautionCard(cards);
  const outcomeCard = cards[cards.length - 1];
  const guidanceWisdom = getCardWisdom(guidanceCard.drawn.card);
  const cautionWisdom = getCardWisdom(cautionCard.drawn.card);
  const outcomeWisdom = getCardWisdom(outcomeCard.drawn.card);

  const doNow = joinSentences(
    guidanceCard.advice,
    guidanceCard.drawn.card.suit
      ? suitWisdom[guidanceCard.drawn.card.suit].action[category]
      : `Hãy ${guidanceWisdom.agency}`,
    `Chọn một bước đủ nhỏ để bạn có thể thực hiện và quan sát kết quả thay vì chỉ suy nghĩ thêm`,
  );

  const avoid = joinSentences(
    cautionCard.warning,
    `Đặc biệt tránh ${cautionWisdom.shadow}`,
  );

  const observe = joinSentences(
    outcomeCard.drawn.card.suit
      ? `Hãy quan sát ${suitWisdom[outcomeCard.drawn.card.suit].evidence[category]}`
      : `Hãy quan sát xem thực tế có đang tạo điều kiện để ${outcomeWisdom.need} hay không`,
    categoryGrounding[category].verification,
  );

  const boundary = joinSentences(
    guidanceCard.drawn.card.suit
      ? suitWisdom[guidanceCard.drawn.card.suit].boundary[category]
      : categoryGrounding[category].boundary,
    `Ranh giới tốt không dùng để trừng phạt; nó giúp bạn biết điều gì mình có thể tiếp tục và điều gì cần dừng lại`,
  );

  return {
    doNow,
    avoid,
    observe,
    boundary,
    reflection: guidanceCard.reflectionQuestion,
  };
}

function buildConfidenceNote(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): string {
  if (spread === 1) {
    return `Một lá bài chỉ nên được dùng như tấm gương cho hiện tại. Hãy giữ phần phù hợp với hoàn cảnh của bạn và kiểm chứng bằng trải nghiệm thực tế.`;
  }

  const dominant = dominantSuit(cards);
  const majorCount = cards.filter(
    ({ drawn }) => drawn.card.arcana === "major",
  ).length;
  const challengingCount = cards.filter(
    ({ tone }) => tone === "challenging",
  ).length;

  const clearSignal =
    dominant && dominant[1] >= (spread === 3 ? 2 : 3)
      ? `Tín hiệu được lặp lại rõ nhất là ${suitContext[category][dominant[0]]}.`
      : majorCount >= Math.ceil(cards.length / 2)
        ? `Tín hiệu rõ nhất nằm ở bài học và cách lựa chọn của bạn, vì Ẩn Chính chiếm tỷ lệ cao.`
        : `Trải bài cho thấy nhiều lớp cùng tồn tại, vì vậy không nên rút toàn bộ kết luận từ một lá riêng lẻ.`;

  const caution =
    challengingCount >= Math.ceil(cards.length / 2)
      ? `Có nhiều lá mang tính thử thách, nhưng điều này mô tả điểm cần xử lý chứ không tuyên bố một kết quả tiêu cực chắc chắn.`
      : `Những phần liên quan tới suy nghĩ hoặc động cơ của người khác vẫn cần được kiểm chứng bằng đối thoại và hành động.`;

  return `${clearSignal} ${caution}`;
}

function buildConclusion(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
  overallTone: MeaningTone,
): string {
  const guidance = chooseGuidanceCard(cards, spread);
  const outcome = cards[cards.length - 1];
  const guidanceWisdom = getCardWisdom(guidance.drawn.card);
  const outcomeWisdom = getCardWisdom(outcome.drawn.card);

  if (spread === 1) {
    return joinSentences(
      categoryGrounding[category].truth,
      `Thông điệp của ${guidance.drawn.card.vietnameseName} là ${guidanceWisdom.agency}`,
      `Bạn chưa cần biết toàn bộ kết quả để chọn một phản ứng tốt hơn cho hiện tại`,
    );
  }

  const toneSentence: Record<MeaningTone, string> = {
    positive:
      "Trải bài có nhiều điều kiện thuận lợi, nhưng sự tích cực chỉ bền khi được chứng minh bằng lựa chọn và hành động nhất quán.",
    balanced:
      "Tình huống chưa nghiêng hoàn toàn về một kết quả; phần bạn chủ động xử lý sẽ có ảnh hưởng đáng kể đến hướng phát triển.",
    challenging:
      "Điểm khó trong trải bài cần được tôn trọng, nhưng nó không tước đi quyền lựa chọn; nó chỉ cho thấy cách cũ đang có giới hạn.",
  };

  return joinSentences(
    toneSentence[overallTone],
    `Bước chuyển nằm ở việc ${guidanceWisdom.agency}`,
    `Khi đó, xu hướng của ${outcome.drawn.card.vietnameseName} có cơ hội biểu hiện trưởng thành hơn qua việc ${outcomeWisdom.agency}, thay vì bị kéo về nguy cơ ${outcomeWisdom.shadow}`,
    categoryGrounding[category].boundary,
  );
}

function buildFinalMessage(
  cards: InterpretedCard[],
  category: TarotCategory,
  spread: SpreadType,
): string {
  const guidance = chooseGuidanceCard(cards, spread);
  const wisdom = getCardWisdom(guidance.drawn.card);

  const categoryClosing: Record<TarotCategory, string> = {
    love:
      "Bạn không cần thu nhỏ nhu cầu của mình để giữ một kết nối. Sự rõ ràng có thể thay đổi câu chuyện, nhưng trước hết nó giúp bạn không đánh mất chính mình trong sự chờ đợi.",
    career:
      "Bạn chưa cần nhìn thấy toàn bộ con đường để đi một bước có trách nhiệm. Sự vững vàng đến từ việc biết mình đang chọn điều gì, dựa trên dữ kiện nào và sẵn sàng điều chỉnh ở đâu.",
    study:
      "Một giai đoạn khó không định nghĩa khả năng của bạn. Sự tự tin đáng tin nhất được xây từ những bước nhỏ có thể lặp lại, đo được và sửa được.",
  };

  return joinSentences(
    `Trải bài khép lại bằng lời nhắc: ${wisdom.agency}`,
    categoryClosing[category],
  );
}

function buildDepthLabel(spread: SpreadType): string {
  if (spread === 1) return "Chỉ dẫn cô đọng cho hiện tại";
  if (spread === 3) return "Diễn biến · nút thắt · hướng lựa chọn";
  return "Bề mặt · gốc rễ · thực tế · quyền lựa chọn";
}

export function interpretReading(
  drawnCards: DrawnCard[],
  category: TarotCategory,
  spread: SpreadType,
): ReadingInterpretation {
  const positions = spreads[spread];

  if (drawnCards.length !== positions.length) {
    throw new Error(
      `Trải ${spread} lá cần đúng ${positions.length} lá, nhưng nhận được ${drawnCards.length}.`,
    );
  }

  const cards: InterpretedCard[] = drawnCards.map((drawn, index) => {
    const position = positions[index];
    const profile = getMeaningProfile(
      drawn.card,
      drawn.orientation,
    );

    return {
      drawn,
      position,
      identity: buildIdentity(drawn),
      coreMeaning: profile.core,
      contextMeaning: buildContextMeaning(
        drawn,
        category,
        profile.core,
      ),
      positionMeaning: buildPositionMeaning(
        position,
        profile.core,
      ),
      roleInsight: buildRoleInsight(
        drawn,
        spread,
        index,
      ),
      signal: buildSignal(drawn, profile.tone),
      practicalFocus: buildPracticalFocus(
        drawn,
        category,
        profile.advice,
      ),
      reflectionQuestion: buildReflectionQuestion(drawn),
      advice: profile.advice,
      warning: profile.warning,
      tone: profile.tone,
    };
  });

  const overallTone = getOverallTone(cards);
  const guidance = buildGuidance(cards, category, spread);
  const energyInsight = buildEnergyInsight(
    cards,
    category,
    spread,
  );
  const headline = buildHeadline(cards, category, spread);
  const sections =
    spread === 1
      ? buildSingleCardSections(cards[0], category)
      : spread === 3
        ? buildThreeCardSections(cards, category)
        : buildSevenCardSections(cards, category);
  const pathways = buildPathways(cards, category, spread);
  const conclusion = buildConclusion(
    cards,
    category,
    spread,
    overallTone,
  );
  const finalMessage = buildFinalMessage(
    cards,
    category,
    spread,
  );

  const connection =
    spread === 1
      ? sections.find((section) => section.id === "see-clearly")
          ?.content ?? headline
      : sections[0]?.content ?? headline;

  const warning = uniqueSentences([
    guidance.avoid,
    guidance.boundary,
  ]).join(" ");

  return {
    cards,
    overview: headline,
    connection,
    energyInsight,
    conclusion,
    finalMessage,
    advice: guidance.doNow,
    warning,
    overallTone,
    headline,
    depthLabel: buildDepthLabel(spread),
    confidenceNote: buildConfidenceNote(
      cards,
      category,
      spread,
    ),
    sections,
    guidance,
    ...pathways,
  };
}
