import type {
  TarotCard,
  TarotOrientation,
  TarotRank,
  TarotSuit,
} from "../types/tarot";

export type MeaningTone = "positive" | "balanced" | "challenging";

export interface OrientationMeaningProfile {
  core: string;
  advice: string;
  warning: string;
  tone: MeaningTone;
}

interface MeaningProfile {
  upright: OrientationMeaningProfile;
  reversed: OrientationMeaningProfile;
}

const majorProfiles: Record<string, MeaningProfile> = {
  "the-fool": {
    upright: {
      core: "Một khởi đầu mới đang mở ra, đi cùng sự tò mò, tự do và niềm tin vào hành trình chưa biết trước.",
      advice: "Hãy bước đi với tinh thần cởi mở nhưng vẫn chuẩn bị những điều cơ bản.",
      warning: "Tự do không đồng nghĩa với bỏ qua hậu quả hoặc trách nhiệm.",
      tone: "positive",
    },
    reversed: {
      core: "Năng lượng khởi đầu đang thiếu chuẩn bị, dễ bốc đồng hoặc bị nỗi sợ sai khiến bạn chần chừ.",
      advice: "Chậm lại, kiểm tra rủi ro và xác định điều bạn thật sự muốn thử.",
      warning: "Tránh quyết định chỉ vì hứng thú nhất thời hoặc muốn trốn khỏi hiện tại.",
      tone: "challenging",
    },
  },
  "the-magician": {
    upright: {
      core: "Bạn đang có đủ công cụ, kỹ năng hoặc cơ hội để biến ý tưởng thành hành động cụ thể.",
      advice: "Tập trung nguồn lực, nói rõ ý định và bắt đầu bằng một bước có thể đo lường.",
      warning: "Đừng dùng sự tự tin để che lấp thiếu sót hoặc thao túng người khác.",
      tone: "positive",
    },
    reversed: {
      core: "Năng lực có thể đang bị dùng sai hướng, phân tán hoặc chưa được chuyển thành kết quả thực tế.",
      advice: "Kiểm tra lại mục tiêu, động cơ và cách bạn đang sử dụng thế mạnh của mình.",
      warning: "Cẩn trọng với lời hứa hấp dẫn nhưng thiếu bằng chứng hoặc hành động.",
      tone: "challenging",
    },
  },
  "the-high-priestess": {
    upright: {
      core: "Trực giác, điều chưa được nói ra và những tín hiệu tinh tế đang giữ vai trò quan trọng.",
      advice: "Tạm lùi lại, quan sát và lắng nghe cảm nhận trước khi ép mình phải kết luận.",
      warning: "Đừng nhầm trực giác với suy đoán hoặc im lặng kéo dài.",
      tone: "balanced",
    },
    reversed: {
      core: "Bạn có thể đang mất kết nối với trực giác, giữ bí mật quá lâu hoặc bỏ qua dữ kiện quan trọng.",
      advice: "Tách cảm xúc khỏi nỗi sợ và tìm thêm thông tin đáng tin cậy.",
      warning: "Cẩn trọng với việc tự thuyết phục mình rằng điều mong muốn chính là sự thật.",
      tone: "challenging",
    },
  },
  "the-empress": {
    upright: {
      core: "Năng lượng nuôi dưỡng, sáng tạo và phát triển đang được khuyến khích; điều được chăm sóc đúng cách có thể lớn lên.",
      advice: "Ưu tiên sự ổn định, chăm sóc bản thân và nuôi dưỡng điều có giá trị lâu dài.",
      warning: "Đừng chăm sóc người khác đến mức bỏ quên nhu cầu và ranh giới của mình.",
      tone: "positive",
    },
    reversed: {
      core: "Sự nuôi dưỡng đang mất cân bằng, có thể thành phụ thuộc, cạn kiệt hoặc thiếu tự tin vào giá trị bản thân.",
      advice: "Khôi phục năng lượng cá nhân trước khi tiếp tục cho đi.",
      warning: "Tránh tìm kiếm sự công nhận bằng cách hy sinh quá mức.",
      tone: "challenging",
    },
  },
  "the-emperor": {
    upright: {
      core: "Trật tự, kỷ luật, trách nhiệm và nền tảng rõ ràng sẽ giúp tình huống ổn định hơn.",
      advice: "Đặt giới hạn, kế hoạch và tiêu chuẩn cụ thể rồi kiên trì thực hiện.",
      warning: "Quy tắc quá cứng có thể khiến bạn không còn nhìn thấy nhu cầu thực tế.",
      tone: "positive",
    },
    reversed: {
      core: "Quyền lực hoặc cấu trúc đang trở nên cứng nhắc, thiếu kiểm soát hoặc không còn phù hợp.",
      advice: "Xem lại cách bạn quản lý và phân biệt kỷ luật với kiểm soát.",
      warning: "Cẩn trọng với thái độ áp đặt, cố chấp hoặc né tránh trách nhiệm.",
      tone: "challenging",
    },
  },
  "the-hierophant": {
    upright: {
      core: "Truyền thống, kiến thức đã được kiểm chứng, người hướng dẫn hoặc một khuôn khổ chung đang có ích.",
      advice: "Học từ người có kinh nghiệm nhưng vẫn hiểu lý do đằng sau quy tắc.",
      warning: "Đừng tuân theo chỉ vì sợ khác biệt hoặc sợ bị đánh giá.",
      tone: "balanced",
    },
    reversed: {
      core: "Bạn đang cần xem lại niềm tin cũ, khuôn mẫu hoặc cách làm theo số đông.",
      advice: "Giữ điều còn giá trị và chủ động loại bỏ quy tắc không còn phù hợp.",
      warning: "Nổi loạn chỉ để phản đối cũng có thể khiến bạn mất phương hướng.",
      tone: "balanced",
    },
  },
  "the-lovers": {
    upright: {
      core: "Sự kết nối, lựa chọn dựa trên giá trị và khả năng hòa hợp đang trở thành trọng tâm.",
      advice: "Hãy chọn điều phù hợp với giá trị cốt lõi và trao đổi thành thật với người liên quan.",
      warning: "Sức hút mạnh không tự động đồng nghĩa với sự phù hợp lâu dài.",
      tone: "positive",
    },
    reversed: {
      core: "Sự kết nối có thể đang lệch nhịp, thiếu thống nhất về giá trị hoặc xuất hiện một lựa chọn khó.",
      advice: "Làm rõ điều mỗi bên thật sự muốn trước khi tiếp tục cam kết.",
      warning: "Tránh để cảm xúc nhất thời hoặc áp lực bên ngoài quyết định thay bạn.",
      tone: "challenging",
    },
  },
  "the-chariot": {
    upright: {
      core: "Ý chí, khả năng điều hướng và quyết tâm tiến lên đang giúp bạn vượt qua lực kéo trái chiều.",
      advice: "Chọn một hướng rõ ràng và duy trì kỷ luật thay vì phân tán năng lượng.",
      warning: "Tiến nhanh nhưng thiếu kiểm soát có thể làm bạn bỏ qua tín hiệu cảnh báo.",
      tone: "positive",
    },
    reversed: {
      core: "Hướng đi đang thiếu thống nhất, dễ mất kiểm soát hoặc cố tiến khi mục tiêu chưa rõ.",
      advice: "Dừng lại để điều chỉnh phương hướng và thống nhất các ưu tiên.",
      warning: "Tránh dùng tốc độ để bù cho sự thiếu chắc chắn.",
      tone: "challenging",
    },
  },
  "strength": {
    upright: {
      core: "Sức mạnh nội tâm, lòng kiên nhẫn và khả năng điều hòa bản năng đang giúp bạn xử lý vấn đề.",
      advice: "Giữ bình tĩnh, mềm mỏng nhưng không từ bỏ ranh giới cần thiết.",
      warning: "Đừng biến sự chịu đựng thành việc chấp nhận điều gây tổn thương kéo dài.",
      tone: "positive",
    },
    reversed: {
      core: "Sự tự tin đang suy giảm hoặc cảm xúc mạnh khiến bạn khó giữ cân bằng.",
      advice: "Đối xử tử tế với bản thân và xây lại sự tự tin bằng những bước nhỏ.",
      warning: "Cẩn trọng với phản ứng bốc đồng hoặc tự chỉ trích quá mức.",
      tone: "challenging",
    },
  },
  "the-hermit": {
    upright: {
      core: "Một giai đoạn chiêm nghiệm, tìm hiểu sâu và tạm tách khỏi tiếng ồn bên ngoài là cần thiết.",
      advice: "Cho mình không gian suy nghĩ và tìm lời khuyên từ nguồn có chiều sâu.",
      warning: "Đừng để thời gian một mình biến thành cô lập hoặc trì hoãn vô hạn.",
      tone: "balanced",
    },
    reversed: {
      core: "Sự thu mình có thể đã kéo dài quá mức, hoặc bạn đang tránh lắng nghe điều bên trong.",
      advice: "Kết nối lại với người đáng tin và biến suy ngẫm thành hành động nhỏ.",
      warning: "Cẩn trọng với việc đóng cửa mọi góp ý vì sợ bị hiểu sai.",
      tone: "challenging",
    },
  },
  "wheel-of-fortune": {
    upright: {
      core: "Chu kỳ đang chuyển động; một cơ hội, bước ngoặt hoặc thay đổi ngoài dự kiến có thể xuất hiện.",
      advice: "Giữ linh hoạt và tận dụng thời điểm thay vì cố giữ mọi thứ đứng yên.",
      warning: "May mắn chỉ có ích khi bạn sẵn sàng hành động và thích nghi.",
      tone: "positive",
    },
    reversed: {
      core: "Bạn có thể đang gặp một chu kỳ trì trệ, lặp lại hoặc thay đổi không theo ý muốn.",
      advice: "Nhìn lại mô hình cũ và xác định phần bạn thực sự có thể kiểm soát.",
      warning: "Tránh đổ toàn bộ trách nhiệm cho hoàn cảnh hoặc chờ vận may tự đổi.",
      tone: "challenging",
    },
  },
  "justice": {
    upright: {
      core: "Sự thật, trách nhiệm và hậu quả công bằng của lựa chọn đang cần được nhìn thẳng.",
      advice: "Dựa vào dữ kiện, cân nhắc hai phía và chịu trách nhiệm với quyết định.",
      warning: "Đừng chỉ tìm lý lẽ có lợi cho mình rồi gọi đó là công bằng.",
      tone: "balanced",
    },
    reversed: {
      core: "Có dấu hiệu thiên lệch, né tránh trách nhiệm hoặc một tình huống chưa được đánh giá công bằng.",
      advice: "Kiểm tra lại thông tin và sửa phần sai lệch mà bạn có thể tác động.",
      warning: "Cẩn trọng với kết luận vội hoặc việc che giấu sự thật.",
      tone: "challenging",
    },
  },
  "the-hanged-man": {
    upright: {
      core: "Tạm dừng, buông cách nhìn cũ và chấp nhận một khoảng chờ có thể mở ra góc nhìn mới.",
      advice: "Đừng ép tiến độ; hãy thay đổi câu hỏi hoặc cách tiếp cận.",
      warning: "Hy sinh chỉ có ý nghĩa khi nó phục vụ mục tiêu rõ ràng.",
      tone: "balanced",
    },
    reversed: {
      core: "Sự trì hoãn có thể không còn đem lại hiểu biết mới, hoặc bạn đang bám vào trạng thái lửng lơ.",
      advice: "Đặt giới hạn cho thời gian chờ và quyết định bước tiếp theo.",
      warning: "Tránh dùng hai chữ 'chưa sẵn sàng' để né một lựa chọn cần thiết.",
      tone: "challenging",
    },
  },
  "death": {
    upright: {
      core: "Một chu kỳ đang kết thúc để nhường chỗ cho thay đổi sâu sắc và giai đoạn mới.",
      advice: "Chấp nhận điều đã hết vai trò và tập trung vào phần có thể tái tạo.",
      warning: "Cố giữ cấu trúc cũ chỉ vì quen thuộc sẽ kéo dài sự mệt mỏi.",
      tone: "balanced",
    },
    reversed: {
      core: "Bạn có thể đang chống lại một kết thúc cần thiết hoặc kéo dài quá trình chuyển đổi.",
      advice: "Nhìn thẳng vào điều cần buông và chia quá trình thay đổi thành từng bước.",
      warning: "Sợ mất mát có thể khiến bạn bỏ lỡ cơ hội tái cấu trúc.",
      tone: "challenging",
    },
  },
  "temperance": {
    upright: {
      core: "Sự cân bằng, điều hòa và kết hợp đúng liều lượng đang tạo ra tiến triển bền vững.",
      advice: "Đi chậm, phối hợp các yếu tố và giữ nhịp ổn định.",
      warning: "Đừng nóng vội phá vỡ một quá trình đang cần thời gian.",
      tone: "positive",
    },
    reversed: {
      core: "Các yếu tố đang mất cân bằng, quá mức hoặc khó phối hợp với nhau.",
      advice: "Điều chỉnh thói quen, kỳ vọng và nhịp độ trước khi cố tiến xa hơn.",
      warning: "Cẩn trọng với kiểu lúc quá nhiệt tình, lúc lại bỏ mặc hoàn toàn.",
      tone: "challenging",
    },
  },
  "the-devil": {
    upright: {
      core: "Một sự ràng buộc, cám dỗ, nỗi sợ hoặc mô hình phụ thuộc đang ảnh hưởng mạnh đến lựa chọn.",
      advice: "Gọi đúng tên điều đang giữ bạn lại và tìm một hành động cụ thể để lấy lại quyền chủ động.",
      warning: "Điều quen thuộc hoặc hấp dẫn không nhất thiết là điều tốt cho bạn.",
      tone: "challenging",
    },
    reversed: {
      core: "Bạn đang bắt đầu nhận ra ràng buộc và có cơ hội thoát khỏi mô hình không lành mạnh.",
      advice: "Duy trì ranh giới và thay thế thói quen cũ bằng lựa chọn thực tế.",
      warning: "Đừng đánh giá thấp khả năng mô hình cũ quay lại khi bạn mất cảnh giác.",
      tone: "balanced",
    },
  },
  "the-tower": {
    upright: {
      core: "Một sự thật, biến động hoặc thay đổi mạnh đang phá vỡ cấu trúc không còn vững.",
      advice: "Ưu tiên an toàn, chấp nhận thông tin mới và xây lại trên nền tảng thật.",
      warning: "Cố phủ nhận điều đã rõ có thể làm biến động trở nên khó xử lý hơn.",
      tone: "challenging",
    },
    reversed: {
      core: "Bạn có thể đang tránh một thay đổi cần thiết hoặc trải qua biến động chủ yếu ở bên trong.",
      advice: "Xử lý vết nứt nhỏ trước khi chúng trở thành khủng hoảng lớn.",
      warning: "Tránh giữ một hệ thống chỉ vì sợ phải bắt đầu lại.",
      tone: "challenging",
    },
  },
  "the-star": {
    upright: {
      core: "Hy vọng, chữa lành và khả năng tìm lại niềm tin đang hiện diện sau giai đoạn khó khăn.",
      advice: "Nuôi dưỡng điều giúp bạn hồi phục và tiếp tục bằng kỳ vọng thực tế.",
      warning: "Hy vọng cần đi cùng hành động, không phải chờ đợi thụ động.",
      tone: "positive",
    },
    reversed: {
      core: "Niềm tin đang giảm sút hoặc bạn khó nhìn thấy hướng đi dù cơ hội hồi phục vẫn còn.",
      advice: "Quay về những mục tiêu nhỏ, thực tế và tìm lại nguồn hỗ trợ.",
      warning: "Cẩn trọng với sự bi quan khiến bạn từ chối cả cơ hội tốt.",
      tone: "challenging",
    },
  },
  "the-moon": {
    upright: {
      core: "Tình huống còn mơ hồ; cảm xúc, nỗi sợ và điều chưa được nói ra đang làm nhận thức thiếu rõ ràng.",
      advice: "Quan sát, kiểm chứng và tránh quyết định lớn khi thông tin còn thiếu.",
      warning: "Đừng coi mọi linh cảm là bằng chứng hoặc để nỗi sợ viết tiếp câu chuyện.",
      tone: "challenging",
    },
    reversed: {
      core: "Sự mơ hồ có thể đang dần được làm sáng tỏ, nhưng cảm xúc tồn đọng vẫn cần được xử lý.",
      advice: "Đối chiếu điều bạn cảm thấy với dữ kiện và nói rõ điều đang nghi ngờ.",
      warning: "Sự thật hé lộ từng phần; đừng vội kết luận từ mảnh thông tin đầu tiên.",
      tone: "balanced",
    },
  },
  "the-sun": {
    upright: {
      core: "Sự rõ ràng, niềm vui và sức sống đang giúp tình huống tiến triển theo hướng cởi mở hơn.",
      advice: "Hãy thể hiện điều bạn biết, ghi nhận thành quả và chia sẻ năng lượng tích cực.",
      warning: "Tự tin quá mức có thể khiến bạn bỏ qua chi tiết nhỏ.",
      tone: "positive",
    },
    reversed: {
      core: "Điều tích cực vẫn tồn tại nhưng bị che bởi trì hoãn, kỳ vọng quá cao hoặc thiếu tự tin.",
      advice: "Điều chỉnh kỳ vọng và tìm lại niềm vui trong tiến bộ thực tế.",
      warning: "Đừng phủ nhận thành quả chỉ vì nó chưa hoàn hảo.",
      tone: "balanced",
    },
  },
  "judgement": {
    upright: {
      core: "Một lời kêu gọi thức tỉnh, đánh giá lại và đưa ra quyết định trưởng thành đang xuất hiện.",
      advice: "Nhìn thẳng vào bài học cũ, tha thứ phần có thể và trả lời điều đang thôi thúc bạn.",
      warning: "Đừng để cảm giác tội lỗi thay thế cho trách nhiệm và sửa đổi thực tế.",
      tone: "balanced",
    },
    reversed: {
      core: "Bạn có thể đang tự phán xét quá nặng, né lời kêu gọi thay đổi hoặc lặp lại bài học chưa giải quyết.",
      advice: "Tách sai lầm khỏi giá trị bản thân và chọn một hành động sửa chữa cụ thể.",
      warning: "Cẩn trọng với việc trì hoãn vì sợ người khác đánh giá.",
      tone: "challenging",
    },
  },
  "the-world": {
    upright: {
      core: "Một chu kỳ đạt đến sự hoàn thành, hội nhập và cảm giác trọn vẹn sau quá trình dài.",
      advice: "Ghi nhận thành quả, khép lại phần cũ và chuẩn bị cho cấp độ tiếp theo.",
      warning: "Đừng vội lao sang mục tiêu mới mà chưa tổng kết bài học.",
      tone: "positive",
    },
    reversed: {
      core: "Một chu kỳ gần hoàn thành nhưng còn mắt xích chưa xử lý hoặc cảm giác dang dở.",
      advice: "Xác định việc cuối cùng cần hoàn tất thay vì làm lại từ đầu.",
      warning: "Cầu toàn có thể khiến bạn không bao giờ cho phép mình kết thúc.",
      tone: "challenging",
    },
  },
};

const minorCoreProfiles: Record<TarotSuit, Record<TarotRank, {
  upright: string;
  reversed: string;
  uprightTone: MeaningTone;
  reversedTone: MeaningTone;
}>> = {
  wands: {
    ace: {
      upright: "Một luồng cảm hứng, động lực hoặc cơ hội hành động mới đang xuất hiện.",
      reversed: "Động lực đang bị chặn, khởi đầu thiếu hướng hoặc năng lượng nhanh chóng nguội đi.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    two: {
      upright: "Bạn đang đứng trước giai đoạn lập kế hoạch, nhìn xa và chọn hướng mở rộng.",
      reversed: "Kế hoạch bị giới hạn bởi sợ hãi, thiếu chuẩn bị hoặc không dám rời vùng an toàn.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    three: {
      upright: "Những nỗ lực ban đầu đang mở ra tiến triển, hợp tác và tầm nhìn rộng hơn.",
      reversed: "Kết quả chậm, kỳ vọng thiếu thực tế hoặc kế hoạch mở rộng chưa đủ nền tảng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    four: {
      upright: "Một cột mốc ổn định, sự đoàn tụ hoặc lý do để ghi nhận thành quả đang hiện diện.",
      reversed: "Nền tảng chung thiếu ổn định, niềm vui bị trì hoãn hoặc cảm giác không thuộc về.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    five: {
      upright: "Cạnh tranh, khác biệt ý kiến và va chạm đang thử thách khả năng phối hợp.",
      reversed: "Xung đột bị né tránh, kéo dài ngầm hoặc năng lượng cạnh tranh đã trở nên vô ích.",
      uprightTone: "challenging",
      reversedTone: "challenging",
    },
    six: {
      upright: "Sự công nhận, tiến bộ và cảm giác chiến thắng đang nâng cao sự tự tin.",
      reversed: "Thành quả chưa được ghi nhận, cái tôi bị tổn thương hoặc bạn đang lệ thuộc vào sự tán thưởng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    seven: {
      upright: "Bạn cần bảo vệ lập trường và kiên định trước áp lực hoặc sự cạnh tranh.",
      reversed: "Sự phòng thủ đang quá mức, bạn kiệt sức hoặc không còn tin vào điều mình bảo vệ.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    eight: {
      upright: "Tin tức, chuyển động nhanh và chuỗi sự kiện đang thúc đẩy tình huống tiến lên.",
      reversed: "Tiến độ bị chậm, thông tin hỗn loạn hoặc hành động thiếu phối hợp.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    nine: {
      upright: "Kinh nghiệm và sức bền giúp bạn đứng vững dù đã mệt mỏi.",
      reversed: "Sự cảnh giác biến thành phòng thủ quá mức hoặc bạn đang gần cạn năng lượng.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    ten: {
      upright: "Trách nhiệm lớn đang đòi hỏi sức lực và khả năng hoàn tất điều đã nhận.",
      reversed: "Gánh nặng vượt quá sức, phân công không công bằng hoặc bạn cần buông bớt.",
      uprightTone: "challenging",
      reversedTone: "challenging",
    },
    page: {
      upright: "Một ý tưởng mới, tin tức hoặc tinh thần khám phá đang khơi lại nhiệt huyết.",
      reversed: "Sự hào hứng thiếu định hướng, tin tức chưa chắc chắn hoặc ý tưởng chưa chín.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    knight: {
      upright: "Năng lượng hành động mạnh, phiêu lưu và theo đuổi mục tiêu đang tăng cao.",
      reversed: "Sự bốc đồng, nóng vội hoặc thay đổi thất thường có thể làm tình huống mất ổn định.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    queen: {
      upright: "Sự tự tin, ấm áp và khả năng truyền cảm hứng đang giúp bạn thu hút cơ hội.",
      reversed: "Tự tin bị dao động, dễ ghen tị hoặc cần sự công nhận quá mức.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    king: {
      upright: "Tầm nhìn, lãnh đạo và khả năng biến tham vọng thành hướng đi rõ ràng đang nổi bật.",
      reversed: "Quyền lực dễ thành áp đặt, kế hoạch quá lớn hoặc hành động thiếu kiên nhẫn.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
  },
  cups: {
    ace: {
      upright: "Một dòng cảm xúc mới, sự mở lòng hoặc cơ hội chữa lành đang bắt đầu.",
      reversed: "Cảm xúc bị dồn nén, khó mở lòng hoặc nguồn năng lượng tình cảm đang cạn.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    two: {
      upright: "Sự đồng thuận, kết nối hai chiều và khả năng hợp tác chân thành đang được hình thành.",
      reversed: "Hai phía lệch nhịp, giao tiếp thiếu cân bằng hoặc cam kết chưa tương xứng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    three: {
      upright: "Tình bạn, sự chia sẻ và niềm vui cộng đồng đang nâng đỡ tình huống.",
      reversed: "Ranh giới nhóm thiếu lành mạnh, vui quá mức hoặc có sự chen vào gây mất cân bằng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    four: {
      upright: "Bạn đang suy ngẫm, thiếu hứng thú hoặc chưa nhìn thấy cơ hội đang có.",
      reversed: "Sự thờ ơ bắt đầu được phá vỡ, hoặc bạn sẵn sàng nhận ra lựa chọn mới.",
      uprightTone: "balanced",
      reversedTone: "balanced",
    },
    five: {
      upright: "Mất mát, tiếc nuối hoặc thất vọng đang chiếm nhiều sự chú ý hơn phần còn lại.",
      reversed: "Quá trình chấp nhận và hồi phục đang bắt đầu, dù cảm xúc cũ vẫn còn.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    six: {
      upright: "Kỷ niệm, sự ngây thơ hoặc ảnh hưởng từ quá khứ đang quay lại.",
      reversed: "Bạn đang lý tưởng hóa quá khứ hoặc cần trưởng thành khỏi một mô hình cũ.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    seven: {
      upright: "Nhiều lựa chọn và hình dung hấp dẫn khiến việc phân biệt thực tế trở nên khó khăn.",
      reversed: "Ảo tưởng dần tan, lựa chọn được thu hẹp hoặc bạn cần đối diện sự thật.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    eight: {
      upright: "Bạn nhận ra điều cũ không còn đủ ý nghĩa và đang cân nhắc rời đi để tìm hướng sâu sắc hơn.",
      reversed: "Bạn ngại buông bỏ, quay lại mô hình cũ hoặc chưa hiểu mình đang tìm gì.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    nine: {
      upright: "Sự mãn nguyện, điều ước và khả năng tận hưởng thành quả đang hiện diện.",
      reversed: "Sự hài lòng chỉ ở bề mặt hoặc kỳ vọng cá nhân đang trở nên quá mức.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    ten: {
      upright: "Sự hòa hợp, gắn kết và cảm giác thuộc về đang tạo nền tảng cảm xúc bền vững.",
      reversed: "Kỳ vọng về hạnh phúc thiếu thực tế hoặc mối liên kết chung đang có vết nứt.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    page: {
      upright: "Một thông điệp cảm xúc, sự nhạy cảm hoặc cảm hứng sáng tạo mới đang xuất hiện.",
      reversed: "Cảm xúc non nớt, mơ mộng quá mức hoặc thông điệp thiếu rõ ràng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    knight: {
      upright: "Sự lãng mạn, lời mời hoặc hành động theo tiếng gọi trái tim đang tiến đến.",
      reversed: "Lời hứa đẹp nhưng thiếu ổn định, cảm xúc thay đổi hoặc lý tưởng hóa đối tượng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    queen: {
      upright: "Trực giác, sự thấu cảm và khả năng chăm sóc cảm xúc đang rất mạnh.",
      reversed: "Bạn dễ bị cảm xúc cuốn đi, phụ thuộc hoặc hấp thụ vấn đề của người khác.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    king: {
      upright: "Sự trưởng thành cảm xúc và khả năng giữ bình tĩnh giúp bạn xử lý tình huống khéo léo.",
      reversed: "Cảm xúc bị kiểm soát quá chặt, thao túng hoặc bộc lộ theo cách khó đoán.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
  },
  swords: {
    ace: {
      upright: "Sự thật, ý tưởng rõ ràng hoặc một quyết định dứt khoát đang mở đường.",
      reversed: "Tư duy rối, thông tin sai lệch hoặc sự thật chưa được diễn đạt đúng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    two: {
      upright: "Bạn đang cân nhắc giữa hai phía và chưa muốn đưa ra lựa chọn cuối cùng.",
      reversed: "Bế tắc kéo dài, thông tin quá tải hoặc quyết định bị ép buộc.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    three: {
      upright: "Một sự thật đau lòng, chia cắt hoặc tổn thương cần được thừa nhận để chữa lành.",
      reversed: "Nỗi đau đang được giải tỏa, hoặc bạn vẫn giữ tổn thương mà chưa xử lý tận gốc.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    four: {
      upright: "Nghỉ ngơi, hồi phục và khoảng lặng là điều cần thiết trước bước tiếp theo.",
      reversed: "Bạn khó nghỉ ngơi, kiệt sức hoặc bị buộc quay lại khi chưa hồi phục.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    five: {
      upright: "Xung đột và nhu cầu thắng có thể để lại hậu quả lớn hơn lợi ích đạt được.",
      reversed: "Bạn muốn chấm dứt xung đột, nhưng dư âm hoặc sự bất mãn vẫn còn.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    six: {
      upright: "Một giai đoạn chuyển tiếp đang giúp bạn rời khỏi khó khăn để tìm vùng ổn định hơn.",
      reversed: "Hành trình bị chậm, hành lý cũ chưa buông hoặc bạn vẫn quay lại vấn đề cũ.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    seven: {
      upright: "Chiến lược, hành động kín đáo hoặc cách tiếp cận không trực diện đang được sử dụng.",
      reversed: "Điều che giấu dễ bị lộ, kế hoạch thiếu hiệu quả hoặc đã đến lúc thành thật.",
      uprightTone: "challenging",
      reversedTone: "challenging",
    },
    eight: {
      upright: "Nỗi sợ và niềm tin hạn chế khiến bạn cảm thấy mắc kẹt hơn thực tế.",
      reversed: "Bạn bắt đầu nhìn thấy lối ra và lấy lại quyền lựa chọn.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    nine: {
      upright: "Lo âu, mất ngủ hoặc suy nghĩ lặp lại đang khuếch đại áp lực tinh thần.",
      reversed: "Nỗi lo bắt đầu giảm, nhưng bạn vẫn cần xử lý nguyên nhân thay vì chỉ trấn an.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    ten: {
      upright: "Một kết thúc đau đớn hoặc sự kiệt sức cho thấy chu kỳ này không thể tiếp tục như cũ.",
      reversed: "Giai đoạn tồi tệ nhất đang qua, nhưng phục hồi cần thời gian và thay đổi thật.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    page: {
      upright: "Sự tò mò, quan sát và nhu cầu tìm hiểu sự thật đang được kích hoạt.",
      reversed: "Tin đồn, giao tiếp thiếu chín chắn hoặc thái độ phòng thủ gây hiểu lầm.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    knight: {
      upright: "Quyết tâm và tư duy nhanh đang thúc đẩy hành động trực diện.",
      reversed: "Nóng vội, tranh luận hoặc hành động không tính hậu quả dễ tạo va chạm.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    queen: {
      upright: "Sự độc lập, sắc sảo và ranh giới rõ giúp bạn nhìn tình huống khách quan.",
      reversed: "Lời nói dễ trở nên lạnh lùng, cay nghiệt hoặc phán xét quá mức.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    king: {
      upright: "Lý trí, chiến lược và tiêu chuẩn công bằng đang dẫn dắt quyết định.",
      reversed: "Quyền lực trí tuệ bị lạm dụng, cứng nhắc hoặc thiếu đồng cảm.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
  },
  pentacles: {
    ace: {
      upright: "Một cơ hội thực tế về tài chính, công việc, học tập hoặc nền tảng lâu dài đang xuất hiện.",
      reversed: "Cơ hội bị bỏ lỡ, kế hoạch thiếu nền tảng hoặc nguồn lực chưa được dùng đúng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    two: {
      upright: "Bạn đang xoay xở nhiều ưu tiên và cần sự linh hoạt để giữ cân bằng.",
      reversed: "Quá tải, quản lý kém hoặc một lĩnh vực đang bị bỏ quên.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    three: {
      upright: "Hợp tác, tay nghề và việc xây dựng chất lượng đang tạo ra tiến bộ.",
      reversed: "Làm việc thiếu phối hợp, tiêu chuẩn thấp hoặc đóng góp chưa được ghi nhận đúng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    four: {
      upright: "Nhu cầu an toàn và kiểm soát tài nguyên đang ảnh hưởng mạnh đến lựa chọn.",
      reversed: "Bạn đang học cách buông sự giữ chặt, hoặc tài nguyên bị quản lý thiếu ổn định.",
      uprightTone: "balanced",
      reversedTone: "balanced",
    },
    five: {
      upright: "Cảm giác thiếu thốn, bất an hoặc bị đứng ngoài đang tạo áp lực.",
      reversed: "Sự hỗ trợ bắt đầu xuất hiện và bạn có cơ hội phục hồi khỏi khó khăn.",
      uprightTone: "challenging",
      reversedTone: "balanced",
    },
    six: {
      upright: "Sự cho và nhận, hỗ trợ và phân bổ nguồn lực đang cần được giữ công bằng.",
      reversed: "Quan hệ cho nhận mất cân bằng, có điều kiện hoặc tạo sự phụ thuộc.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    seven: {
      upright: "Kiên nhẫn, đánh giá tiến độ và đầu tư dài hạn đang quan trọng hơn kết quả tức thì.",
      reversed: "Bạn sốt ruột, nghi ngờ công sức hoặc cần thay đổi cách đầu tư nguồn lực.",
      uprightTone: "balanced",
      reversedTone: "challenging",
    },
    eight: {
      upright: "Kỷ luật, luyện tập và sự chăm chỉ đang nâng cao tay nghề từng bước.",
      reversed: "Làm qua loa, lặp lại máy móc hoặc cầu toàn khiến tiến độ giảm.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    nine: {
      upright: "Sự độc lập, thành quả và khả năng tự chủ đang đem lại cảm giác vững vàng.",
      reversed: "Sự ổn định phụ thuộc bề ngoài, chi tiêu quá mức hoặc khó tận hưởng thành quả.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    ten: {
      upright: "Nền tảng lâu dài, gia đình, di sản hoặc sự ổn định bền vững đang được xây dựng.",
      reversed: "Nền tảng chung có bất đồng, tài chính thiếu ổn định hoặc mục tiêu dài hạn lệch nhau.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    page: {
      upright: "Một cơ hội học hỏi thực tế, kế hoạch mới hoặc tin tức liên quan đến nguồn lực đang đến.",
      reversed: "Thiếu tập trung, trì hoãn hoặc kế hoạch thực tế chưa được bắt đầu.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    knight: {
      upright: "Sự bền bỉ, trách nhiệm và cách tiến chậm mà chắc đang tạo kết quả.",
      reversed: "Trì trệ, bảo thủ hoặc làm việc theo thói quen mà thiếu mục tiêu.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    queen: {
      upright: "Khả năng chăm sóc thực tế, quản lý nguồn lực và tạo sự ổn định đang nổi bật.",
      reversed: "Bạn đang cho đi quá nhiều, bất an vật chất hoặc bỏ quên nhu cầu của mình.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
    king: {
      upright: "Khả năng quản trị, ổn định và tạo thành quả vật chất lâu dài đang mạnh.",
      reversed: "Sự kiểm soát bằng tiền bạc, vật chất hoặc tư duy chỉ coi trọng kết quả có thể gây mất cân bằng.",
      uprightTone: "positive",
      reversedTone: "challenging",
    },
  },
};

const rankGuidance: Record<TarotRank, { advice: string; warning: string }> = {
  ace: {
    advice: "Đón nhận cơ hội nhưng hãy biến cảm hứng thành bước đầu cụ thể.",
    warning: "Đừng bỏ lỡ tín hiệu ban đầu hoặc kỳ vọng kết quả ngay lập tức.",
  },
  two: {
    advice: "So sánh lựa chọn và xác định ưu tiên trước khi cam kết.",
    warning: "Do dự kéo dài có thể khiến hoàn cảnh quyết định thay bạn.",
  },
  three: {
    advice: "Quan sát tiến độ và hợp tác với người có cùng mục tiêu.",
    warning: "Tránh mở rộng quá nhanh khi nền tảng chưa đủ vững.",
  },
  four: {
    advice: "Củng cố điều đang có nhưng vẫn để chỗ cho thay đổi.",
    warning: "Ổn định quá mức có thể biến thành đóng kín hoặc trì trệ.",
  },
  five: {
    advice: "Đối diện phần khó khăn và tập trung vào điều có thể sửa.",
    warning: "Đừng để xung đột hoặc mất mát định nghĩa toàn bộ câu chuyện.",
  },
  six: {
    advice: "Ghi nhận tiến triển và giữ sự trao đổi công bằng.",
    warning: "Cẩn trọng với việc phụ thuộc vào công nhận hoặc sự hỗ trợ bên ngoài.",
  },
  seven: {
    advice: "Kiên nhẫn, kiểm chứng lựa chọn và bảo vệ điều thực sự có giá trị.",
    warning: "Đừng cố giữ mọi thứ chỉ vì đã đầu tư nhiều công sức.",
  },
  eight: {
    advice: "Tập trung, duy trì nhịp đều và xử lý từng việc một.",
    warning: "Tốc độ hoặc sự lặp lại không thay thế cho định hướng đúng.",
  },
  nine: {
    advice: "Bảo vệ giới hạn và tiếp tục bằng sức bền có tính toán.",
    warning: "Đừng chờ đến khi cạn kiệt mới cho phép mình nghỉ.",
  },
  ten: {
    advice: "Hoàn tất điều quan trọng và chia sẻ gánh nặng hợp lý.",
    warning: "Ôm quá nhiều trách nhiệm có thể khiến thành quả mất ý nghĩa.",
  },
  page: {
    advice: "Giữ tinh thần học hỏi và kiểm chứng thông tin mới.",
    warning: "Sự háo hức ban đầu có thể làm bạn đánh giá thấp yêu cầu thực tế.",
  },
  knight: {
    advice: "Hành động có mục tiêu, đồng thời kiểm soát tốc độ.",
    warning: "Nóng vội hoặc quá cứng nhắc đều có thể làm lệch hướng.",
  },
  queen: {
    advice: "Tin vào năng lực nội tại và dẫn dắt bằng sự trưởng thành.",
    warning: "Đừng để bất an khiến bạn kiểm soát hoặc so sánh quá mức.",
  },
  king: {
    advice: "Đặt tầm nhìn rõ và chịu trách nhiệm với ảnh hưởng của mình.",
    warning: "Quyền lực thiếu linh hoạt dễ trở thành áp đặt.",
  },
};

export function getMeaningProfile(
  card: TarotCard,
  orientation: TarotOrientation,
): OrientationMeaningProfile {
  if (card.arcana === "major") {
    const profile = majorProfiles[card.id];

    if (!profile) {
      throw new Error(`Thiếu dữ liệu giải nghĩa cho lá ${card.id}.`);
    }

    return profile[orientation];
  }

  if (!card.suit || !card.rank) {
    throw new Error(`Lá Minor Arcana ${card.id} thiếu suit hoặc rank.`);
  }

  const core = minorCoreProfiles[card.suit][card.rank];
  const guidance = rankGuidance[card.rank];

  return {
    core: orientation === "upright" ? core.upright : core.reversed,
    advice: guidance.advice,
    warning: guidance.warning,
    tone:
      orientation === "upright"
        ? core.uprightTone
        : core.reversedTone,
  };
}
