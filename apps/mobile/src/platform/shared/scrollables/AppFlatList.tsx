// AppFlatList.tsx (For dynamic lists, feeds, and logs)


{/* Layer 3: Universal FlatList Primitive with built-in empty state & type safety 
      <AppFlatList<ListItem>
        data={dataList}
        emptyMessage="No items found"
        renderItem={(item) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
          </View>
        )}
      />
*/}

import React from 'react';
import { FlatList, FlatListProps, StyleSheet, View, Text } from 'react-native';

interface AppFlatListProps<T> extends Omit<FlatListProps<T>, 'renderItem'> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  horizontal?: boolean;
  emptyMessage?: string;
}

export function AppFlatList<T>({
  data,
  renderItem,
  horizontal = false,
  emptyMessage = 'No records found',
  contentContainerStyle,
  ...props
}: AppFlatListProps<T>) {
  return (
    <FlatList<T>
      data={data}
      horizontal={horizontal}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item: any, index) => item.id?.toString() || index.toString()}
      renderItem={({ item, index }) => <>{renderItem(item, index)}</>}
      contentContainerStyle={[
        data.length === 0 ? styles.emptyContainer : null,
        horizontal ? styles.horizontalContent : styles.verticalContent,
        contentContainerStyle,
      ]}
      ListEmptyComponent={
        <View style={styles.emptyWrapper}>
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      }
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  verticalContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  horizontalContent: {
    paddingHorizontal: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyWrapper: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});