// 喜雀AIPMS 模拟数据

export type RoomStatus = 'occupied' | 'available' | 'cleaning' | 'maintenance' | 'reserved';

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: 'standard' | 'deluxe' | 'suite' | 'presidential';
  typeName: string;
  status: RoomStatus;
  price: number;
  guest?: string;
  checkIn?: string;
  checkOut?: string;
}

export interface Reservation {
  id: string;
  guestName: string;
  phone: string;
  roomType: string;
  roomNumber?: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'pending' | 'checked-in' | 'checked-out' | 'cancelled';
  amount: number;
  source: 'direct' | 'ctrip' | 'meituan' | 'booking' | 'walk-in';
  createdAt: string;
  notes?: string;
}

export interface DailyRevenue {
  date: string;
  revenue: number;
  occupancy: number;
}

export const roomStatusMap: Record<RoomStatus, { label: string; color: string; bg: string }> = {
  occupied: { label: '已入住', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  available: { label: '空闲可售', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  cleaning: { label: '待清洁', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  maintenance: { label: '维修中', color: 'text-red-700', bg: 'bg-red-50 border-red-200' },
  reserved: { label: '已预订', color: 'text-violet-700', bg: 'bg-violet-50 border-violet-200' },
};

export const reservationStatusMap: Record<string, { label: string; color: string }> = {
  confirmed: { label: '已确认', color: 'bg-blue-100 text-blue-700' },
  pending: { label: '待确认', color: 'bg-amber-100 text-amber-700' },
  'checked-in': { label: '已入住', color: 'bg-emerald-100 text-emerald-700' },
  'checked-out': { label: '已退房', color: 'bg-gray-100 text-gray-600' },
  cancelled: { label: '已取消', color: 'bg-red-100 text-red-700' },
};

export const sourceMap: Record<string, string> = {
  direct: '直销',
  ctrip: '携程',
  meituan: '美团',
  booking: 'Booking',
  'walk-in': '上门散客',
};

// 生成房间数据
export function generateRooms(): Room[] {
  const floors = [3, 5, 6, 8, 10, 12, 15, 16, 18, 20];
  const roomsPerFloor = 8;
  const roomTypes: Array<{ type: Room['type']; name: string; price: number; weight: number }> = [
    { type: 'standard', name: '标准大床房', price: 488, weight: 40 },
    { type: 'standard', name: '标准双床房', price: 528, weight: 30 },
    { type: 'deluxe', name: '豪华大床房', price: 788, weight: 15 },
    { type: 'deluxe', name: '豪华江景房', price: 988, weight: 8 },
    { type: 'suite', name: '行政套房', price: 1688, weight: 5 },
    { type: 'presidential', name: '总统套房', price: 3888, weight: 2 },
  ];

  const statuses: RoomStatus[] = ['occupied', 'available', 'cleaning', 'maintenance', 'reserved'];
  const statusWeights = [45, 20, 15, 5, 15];
  const guestNames = ['张伟', '李娜', '王芳', '刘洋', '陈静', '杨帆', '赵磊', '黄丽', '周强', '吴敏', '徐明', '孙婷', '马超', '朱红', '胡建'];
  const rooms: Room[] = [];

  let id = 1;
  for (const floor of floors) {
    for (let i = 1; i <= roomsPerFloor; i++) {
      const roomNum = `${floor}0${i}`;
      const typeIdx = weightedRandom(roomTypes.map(t => t.weight));
      const roomType = roomTypes[typeIdx];
      const statusIdx = weightedRandom(statusWeights);
      const status = statuses[statusIdx];

      const room: Room = {
        id: `room-${id++}`,
        number: roomNum,
        floor,
        type: roomType.type,
        typeName: roomType.name,
        status,
        price: roomType.price,
      };

      if (status === 'occupied' || status === 'reserved') {
        room.guest = guestNames[Math.floor(Math.random() * guestNames.length)];
        const today = new Date();
        const checkInOffset = status === 'occupied' ? -Math.floor(Math.random() * 3) : 0;
        const checkOutOffset = status === 'occupied' ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 5) + 1;
        room.checkIn = formatDate(addDays(today, checkInOffset));
        room.checkOut = formatDate(addDays(today, checkOutOffset));
      }

      rooms.push(room);
    }
  }

  return rooms;
}

// 生成预订数据
export function generateReservations(): Reservation[] {
  const reservations: Reservation[] = [];
  const guestNames = ['张伟', '李娜', '王芳', '刘洋', '陈静', '杨帆', '赵磊', '黄丽', '周强', '吴敏', '徐明', '孙婷', '马超', '朱红', '胡建', '林峰', '郭靖', '何冰', '高圆', '罗文'];
  const roomTypes = ['标准大床房', '标准双床房', '豪华大床房', '豪华江景房', '行政套房', '总统套房'];
  const sources: Reservation['source'][] = ['direct', 'ctrip', 'meituan', 'booking', 'walk-in'];
  const statuses: Reservation['status'][] = ['confirmed', 'pending', 'checked-in', 'checked-out', 'cancelled'];
  const statusWeights = [25, 15, 30, 20, 10];

  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const statusIdx = weightedRandom(statusWeights);
    const checkInOffset = Math.floor(Math.random() * 14) - 5;
    const nights = Math.floor(Math.random() * 4) + 1;

    reservations.push({
      id: `res-${String(i + 1).padStart(4, '0')}`,
      guestName: guestNames[Math.floor(Math.random() * guestNames.length)],
      phone: `1${['3', '5', '7', '8', '9'][Math.floor(Math.random() * 5)]}${String(Math.floor(Math.random() * 1000000000)).padStart(9, '0')}`,
      roomType: roomTypes[Math.floor(Math.random() * roomTypes.length)],
      roomNumber: Math.random() > 0.3 ? `${[3, 5, 6, 8, 10][Math.floor(Math.random() * 5)]}0${Math.floor(Math.random() * 8) + 1}` : undefined,
      checkIn: formatDate(addDays(today, checkInOffset)),
      checkOut: formatDate(addDays(today, checkInOffset + nights)),
      status: statuses[statusIdx],
      amount: [488, 528, 788, 988, 1688, 3888][Math.floor(Math.random() * 6)] * nights,
      source: sources[Math.floor(Math.random() * sources.length)],
      createdAt: formatDate(addDays(today, checkInOffset - Math.floor(Math.random() * 7))),
      notes: Math.random() > 0.7 ? '需要高楼层、安静房间' : undefined,
    });
  }

  return reservations.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// 生成近7天营收数据
export function generateRevenueData(): DailyRevenue[] {
  const data: DailyRevenue[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = addDays(today, -i);
    data.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      revenue: Math.floor(Math.random() * 30000) + 45000,
      occupancy: Math.floor(Math.random() * 25) + 65,
    });
  }
  return data;
}

// 工具函数
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function weightedRandom(weights: number[]): number {
  const total = weights.reduce((sum, w) => sum + w, 0);
  let rand = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    rand -= weights[i];
    if (rand <= 0) return i;
  }
  return weights.length - 1;
}
