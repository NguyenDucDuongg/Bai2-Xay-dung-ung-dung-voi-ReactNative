
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#16A36A';
const DARK = '#183B2C';
const LIGHT = '#EAF7F0';

export default function App() {
  const [tab, setTab] = useState('home');
  const [water, setWater] = useState(3);
  const [habits, setHabits] = useState([
    { id: 1, name: 'Uống đủ nước', icon: 'water-outline', done: true },
    { id: 2, name: 'Tập thể dục 30 phút', icon: 'barbell-outline', done: false },
    { id: 3, name: 'Đi bộ mỗi ngày', icon: 'walk-outline', done: true },
    { id: 4, name: 'Ngủ đủ giấc', icon: 'moon-outline', done: false },
  ]);
  const [newHabit, setNewHabit] = useState('');

  const completed = habits.filter(h => h.done).length;

  const addHabit = () => {
    if (!newHabit.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên thói quen!');
      return;
    }

    setHabits([
      ...habits,
      {
        id: Date.now(),
        name: newHabit.trim(),
        icon: 'checkmark-circle-outline',
        done: false,
      },
    ]);
    setNewHabit('');
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, done: !h.done } : h
    ));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const Header = ({ title, subtitle }) => (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>{subtitle}</Text>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <View style={styles.avatar}>
        <Ionicons name="person" size={24} color={GREEN} />
      </View>
    </View>
  );

  const Card = ({ children, style }) => (
    <View style={[styles.card, style]}>{children}</View>
  );

  const HomeScreen = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Header title="Tổng quan sức khỏe" subtitle="XIN CHÀO, BẠN!" />

      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerSmall}>MỤC TIÊU HÔM NAY</Text>
          <Text style={styles.bannerTitle}>Sống khỏe{'\n'}mỗi ngày!</Text>
          <Text style={styles.bannerText}>
            Kiên trì một chút, khỏe mạnh hơn mỗi ngày.
          </Text>
        </View>
        <Ionicons name="fitness" size={85} color="#D0F3DF" />
      </View>

      <Text style={styles.sectionTitle}>Hoạt động hôm nay</Text>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="footsteps-outline" size={23} color={GREEN} />
          </View>
          <Text style={styles.statNumber}>6.250</Text>
          <Text style={styles.statLabel}>Bước chân</Text>
          <Text style={styles.statNote}>/ 10.000 bước</Text>
        </Card>

        <Card style={styles.statCard}>
          <View style={[styles.iconCircle, { backgroundColor: '#FFF2DF' }]}>
            <Ionicons name="flame-outline" size={23} color="#F29C38" />
          </View>
          <Text style={styles.statNumber}>320</Text>
          <Text style={styles.statLabel}>Calo tiêu thụ</Text>
          <Text style={styles.statNote}>kcal</Text>
        </Card>
      </View>

      <Card>
        <View style={styles.cardHeading}>
          <Text style={styles.sectionTitle}>Lượng nước uống</Text>
          <Ionicons name="water" size={23} color="#3B9FE5" />
        </View>
        <Text style={styles.waterNumber}>{water}/8 ly nước</Text>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: `${Math.min(water / 8 * 100, 100)}%`, backgroundColor: '#3B9FE5' }]} />
        </View>
        <Text style={styles.muted}>Mục tiêu mỗi ngày: 8 ly</Text>
        <TouchableOpacity
          style={styles.addWater}
          onPress={() => setWater(w => Math.min(w + 1, 8))}
        >
          <Ionicons name="add-circle-outline" size={20} color="white" />
          <Text style={styles.addWaterText}>Thêm 1 ly nước</Text>
        </TouchableOpacity>
      </Card>

      <Card>
        <View style={styles.cardHeading}>
          <Text style={styles.sectionTitle}>Thói quen hôm nay</Text>
          <Text style={styles.greenText}>{completed}/{habits.length}</Text>
        </View>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: habits.length ? `${completed / habits.length * 100}%` : '0%' }]} />
        </View>
        <Text style={styles.muted}>Hãy duy trì những thói quen tích cực nhé!</Text>
        <TouchableOpacity onPress={() => setTab('habits')}>
          <Text style={styles.linkText}>Xem tất cả thói quen →</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );

  const HabitsScreen = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Header title="Thói quen của tôi" subtitle="KIÊN TRÌ MỖI NGÀY" />

      <Card>
        <Text style={styles.sectionTitle}>Thêm thói quen mới</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên thói quen..."
          value={newHabit}
          onChangeText={setNewHabit}
        />
        <TouchableOpacity style={styles.primaryButton} onPress={addHabit}>
          <Ionicons name="add" size={21} color="white" />
          <Text style={styles.buttonText}>Thêm thói quen</Text>
        </TouchableOpacity>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Danh sách thói quen</Text>
        <Text style={styles.muted}>
          Đã hoàn thành {completed}/{habits.length} thói quen
        </Text>

        {habits.map(item => (
          <View key={item.id} style={styles.habitItem}>
            <TouchableOpacity
              style={[styles.habitIcon, item.done && { backgroundColor: LIGHT }]}
              onPress={() => toggleHabit(item.id)}
            >
              <Ionicons name={item.icon} size={23} color={GREEN} />
            </TouchableOpacity>

            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => toggleHabit(item.id)}
            >
              <Text style={[
                styles.habitName,
                item.done && styles.doneText
              ]}>
                {item.name}
              </Text>
              <Text style={styles.muted}>
                {item.done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteHabit(item.id)}>
              <Ionicons name="trash-outline" size={21} color="#E36B6B" />
            </TouchableOpacity>
          </View>
        ))}
      </Card>
    </ScrollView>
  );

  const StatsScreen = () => {
    const days = [
      { day: 'T2', value: 45 },
      { day: 'T3', value: 70 },
      { day: 'T4', value: 55 },
      { day: 'T5', value: 90 },
      { day: 'T6', value: 65 },
      { day: 'T7', value: 80 },
      { day: 'CN', value: 60 },
    ];

    return (
      <ScrollView>
        <Header title="Thống kê hoạt động" subtitle="THEO DÕI TIẾN ĐỘ" />

        <Card>
          <Text style={styles.sectionTitle}>Tổng quan tuần này</Text>
          <Text style={styles.bigNumber}>42.580</Text>
          <Text style={styles.muted}>Tổng số bước chân</Text>
          <View style={styles.chart}>
            {days.map((d, i) => (
              <View key={d.day} style={styles.chartColumn}>
                <View style={styles.barBackground}>
                  <View style={[
                    styles.bar,
                    { height: `${d.value}%` },
                    i === 3 && { backgroundColor: '#F2A84B' }
                  ]} />
                </View>
                <Text style={styles.chartLabel}>{d.day}</Text>
              </View>
            ))}
          </View>
        </Card>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Ionicons name="time-outline" size={27} color={GREEN} />
            <Text style={styles.statNumber}>210</Text>
            <Text style={styles.statLabel}>Phút vận động</Text>
          </Card>
          <Card style={styles.statCard}>
            <Ionicons name="flame-outline" size={27} color="#F29C38" />
            <Text style={styles.statNumber}>1.850</Text>
            <Text style={styles.statLabel}>Calo tiêu thụ</Text>
          </Card>
        </View>

        <Card>
          <Text style={styles.sectionTitle}>Đánh giá tuần</Text>
          <Text style={styles.bodyText}>
            Bạn đã duy trì nhiều hoạt động tích cực trong tuần này.
            Hãy tiếp tục cố gắng để đạt mục tiêu sức khỏe!
          </Text>
        </Card>
      </ScrollView>
    );
  };

  const ProfileScreen = () => (
    <ScrollView>
      <Header title="Thông tin cá nhân" subtitle="HỒ SƠ CỦA BẠN" />

      <Card style={{ alignItems: 'center', paddingVertical: 30 }}>
        <View style={styles.profileAvatar}>
          <Ionicons name="person" size={48} color={GREEN} />
        </View>
        <Text style={styles.profileName}>Người dùng FitLife</Text>
        <Text style={styles.muted}>Thành viên FitLife</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Cài đặt cá nhân</Text>
        {[
          ['person-outline', 'Thông tin tài khoản'],
          ['flag-outline', 'Mục tiêu sức khỏe'],
          ['notifications-outline', 'Thông báo'],
          ['settings-outline', 'Cài đặt ứng dụng'],
          ['help-circle-outline', 'Trợ giúp'],
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => Alert.alert(item[1], 'Tính năng đang được phát triển.')}
          >
            <Ionicons name={item[0]} size={23} color={GREEN} />
            <Text style={styles.menuText}>{item[1]}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </Card>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5FAF7" />

      <View style={styles.content}>
        {tab === 'home' && <HomeScreen />}
        {tab === 'habits' && <HabitsScreen />}
        {tab === 'stats' && <StatsScreen />}
        {tab === 'profile' && <ProfileScreen />}
      </View>

      <View style={styles.bottomBar}>
        {[
          ['home', 'home-outline', 'Trang chủ'],
          ['habits', 'checkbox-outline', 'Thói quen'],
          ['stats', 'bar-chart-outline', 'Thống kê'],
          ['profile', 'person-outline', 'Cá nhân'],
        ].map(item => (
          <TouchableOpacity
            key={item[0]}
            style={styles.tabItem}
            onPress={() => setTab(item[0])}
          >
            <Ionicons
              name={item[1]}
              size={23}
              color={tab === item[0] ? GREEN : '#9AA9A0'}
            />
            <Text style={[
              styles.tabText,
              tab === item[0] && styles.activeTabText
            ]}>
              {item[2]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAF7',
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
    marginTop: 8,
  },
  greeting: {
    color: GREEN,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: DARK,
    marginTop: 5,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: LIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    backgroundColor: DARK,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerSmall: {
    color: '#A6E9C4',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  bannerText: {
    fontSize: 11,
    color: '#C7D9CE',
    marginTop: 9,
    lineHeight: 17,
    maxWidth: 190,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: DARK,
    marginBottom: 13,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 17,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
  },
  iconCircle: {
    backgroundColor: LIGHT,
    width: 43,
    height: 43,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: DARK,
  },
  statLabel: {
    fontSize: 12,
    color: '#52645A',
    marginTop: 5,
  },
  statNote: {
    fontSize: 10,
    color: '#9AA9A0',
    marginTop: 4,
  },
  cardHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waterNumber: {
    fontSize: 24,
    color: '#318DCE',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#EAF0EC',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: GREEN,
    borderRadius: 10,
  },
  muted: {
    color: '#94A198',
    fontSize: 11,
    marginTop: 4,
  },
  addWater: {
    backgroundColor: '#318DCE',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
    gap: 7,
  },
  addWaterText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  greenText: {
    color: GREEN,
    fontWeight: 'bold',
  },
  linkText: {
    color: GREEN,
    fontWeight: 'bold',
    marginTop: 15,
    fontSize: 13,
  },
  input: {
    backgroundColor: '#F5FAF7',
    borderWidth: 1,
    borderColor: '#E1EBE4',
    padding: 13,
    borderRadius: 12,
    fontSize: 14,
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: GREEN,
    padding: 13,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  habitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3EF',
    gap: 12,
  },
  habitIcon: {
    width: 43,
    height: 43,
    backgroundColor: '#F5FAF7',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitName: {
    color: DARK,
    fontWeight: 'bold',
    fontSize: 13,
  },
  doneText: {
    color: '#9AA9A0',
    textDecorationLine: 'line-through',
  },
  bigNumber: {
    fontSize: 34,
    fontWeight: 'bold',
    color: GREEN,
    marginTop: 5,
  },
  chart: {
    height: 175,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginTop: 25,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    height: 125,
    width: 19,
    backgroundColor: '#EDF5F0',
    borderRadius: 10,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    backgroundColor: GREEN,
    borderRadius: 10,
  },
  chartLabel: {
    color: '#829087',
    fontSize: 11,
    marginTop: 10,
  },
  bodyText: {
    color: '#637268',
    fontSize: 13,
    lineHeight: 21,
  },
  profileAvatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  profileName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: DARK,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3EF',
    gap: 13,
  },
  menuText: {
    flex: 1,
    color: DARK,
    fontSize: 13,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingTop: 12,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: '#EDF2EE',
    justifyContent: 'space-around',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 4,
  },
  tabText: {
    fontSize: 10,
    color: '#9AA9A0',
  },
  activeTabText: {
    color: GREEN,
    fontWeight: 'bold',
  },
});
