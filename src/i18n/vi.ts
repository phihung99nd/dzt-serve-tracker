import type { Translations } from './types';

export const vi: Translations = {
  app: {
    title: 'Theo dõi Giao cầu',
  },
  header: {
    ariaToggleTheme: 'Chuyển chế độ sáng/tối',
    switchToLight: 'Chuyển sang chế độ sáng',
    switchToDark: 'Chuyển sang chế độ tối',
    ariaSwitchLanguage: 'Chuyển ngôn ngữ',
  },
  setup: {
    title: 'Trận đấu đôi mới',
    subtitle: 'Thiết lập đội và vị trí xuất phát',
    teamA: 'Đội A',
    teamB: 'Đội B',
    teamNameOptional: 'Tên đội (tùy chọn)',
    player1: 'Vận động viên 1',
    player2: 'Vận động viên 2',
    position: 'Vị trí',
    playerNamePlaceholder: 'Tên vận động viên',
    startMatch: 'Bắt đầu trận đấu',
    errorFillPlayers: 'Vui lòng điền tên tất cả vận động viên.',
  },
  scoreboard: {
    serving: 'Giao cầu',
    score: 'Điểm',
    wins: 'chiến thắng!',
    finalScore: 'Tỉ số chung cuộc',
  },
  controls: {
    point: '+1 Điểm',
    undo: 'Hoàn tác',
    reset: 'Đặt lại',
    newMatch: 'Trận mới',
  },
  infoPanel: {
    server: 'Người giao cầu',
    receiver: 'Người đỡ cầu',
    serviceSide: 'Bên giao cầu',
    rally: 'Pha cầu',
    left: 'Trái',
    right: 'Phải',
  },
  court: {
    net: 'LƯỚI',
    server: 'Giao cầu',
    receiver: 'Đỡ cầu',
    aRightBLeft: 'Phải đội A / Trái đội B',
    aLeftBRight: 'Trái đội A / Phải đội B',
  },
};
