import { Topic } from './types';

export const TOPICS: Topic[] = [
  // Số học - Lũy thừa
  { id: 'luythua_sosanh', name: 'So sánh hai lũy thừa', group: 'arithmetic' },
  { id: 'luythua_nhan', name: 'Nhân hai lũy thừa cùng cơ số', group: 'arithmetic' },
  { id: 'luythua_timmu', name: 'Tìm số mũ chưa biết của một lũy thừa', group: 'arithmetic' },
  { id: 'luythua_nangcao', name: 'Nâng cao: Nhân, chia hai lũy thừa cùng số mũ', group: 'arithmetic' },
  
  // Số học - Thứ tự thực hiện phép tính
  { id: 'thutu_pheptinh', name: 'Thứ tự thực hiện phép tính', group: 'arithmetic' },
  { id: 'timx_thutu', name: 'Tìm số chưa biết (liên quan thứ tự phép tính)', group: 'arithmetic' },

  // Số học - Số nguyên tố, ƯC, BC
  { id: 'songuyento', name: 'Nhận biết số nguyên tố, hợp số', group: 'arithmetic' },
  { id: 'phantich_thuasonguyento', name: 'Phân tích một số ra thừa số nguyên tố và ứng dụng', group: 'arithmetic' },
  { id: 'ucln', name: 'Ước chung, ước chung lớn nhất (kèm điều kiện)', group: 'arithmetic' },
  { id: 'ucln_thucte', name: 'Bài toán thực tế về ƯCLN', group: 'arithmetic' },
  { id: 'bcnn', name: 'Bội chung, bội chung nhỏ nhất (kèm điều kiện)', group: 'arithmetic' },
  { id: 'bcnn_thucte', name: 'Bài toán thực tế về BCNN', group: 'arithmetic' },

  // Số học - Số nguyên
  { id: 'cong_cungdau', name: 'Cộng hai số nguyên cùng dấu', group: 'arithmetic' },
  { id: 'cong_khacdau', name: 'Cộng hai số nguyên khác dấu', group: 'arithmetic' },
  { id: 'tong_nhieuso', name: 'Tính tổng nhiều số nguyên', group: 'arithmetic' },
  { id: 'tinh_hoply', name: 'Tính hợp lý (tính chất phép cộng số nguyên)', group: 'arithmetic' },
  { id: 'tru_songuyen', name: 'Trừ các số nguyên', group: 'arithmetic' },
  { id: 'timx_tru', name: 'Tìm số chưa biết trong phép trừ số nguyên', group: 'arithmetic' },

  // Hình học
  { id: 'hinh_binhhanh', name: 'Chu vi và diện tích hình bình hành', group: 'geometry' },
  { id: 'hinh_thoi', name: 'Chu vi và diện tích hình thoi', group: 'geometry' },
  { id: 'hinh_vuong', name: 'Chu vi và diện tích hình vuông', group: 'geometry' },
  { id: 'tamgiac_deu', name: 'Các yếu tố cơ bản của tam giác đều', group: 'geometry' },
];

export const QUESTION_COUNTS = [5, 10, 15];