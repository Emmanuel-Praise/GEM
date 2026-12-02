import React, { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CommentItem, Post } from '../types';
import { ColorPalette, radius } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { COMMENT_POOL } from '../data/mockPosts';
import { fmtCount } from '../utils/format';

type Props = {
  post: Post | null;
  onClose: () => void;
  onCommentAdded: () => void;
};

export function CommentsDrawer({ post, onClose, onCommentAdded }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const [draft, setDraft] = useState('');
  const [extra, setExtra] = useState<CommentItem[]>([]);

  const seed = useMemo(() => {
    if (!post) return [];
    const start = Number(post.id) % 2;
    return COMMENT_POOL.slice(start, start + 5);
  }, [post]);

  const list = useMemo(() => [...extra, ...seed], [extra, seed]);

  const close = () => {
    setDraft('');
    setExtra([]);
    onClose();
  };

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    setExtra((prev) => [{ username: 'you', text, time: 'just now' }, ...prev]);
    setDraft('');
    onCommentAdded();
  };

  return (
    <Modal visible={!!post} transparent animationType="slide" onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={close} />
      <View style={styles.drawer} accessibilityViewIsModal>
        <View style={styles.header}>
          {/* Parent already bumps post.comments on submit; adding extra.length
              here counted every new comment twice. */}
          <Text style={styles.headerTitle}>
            {post ? `${fmtCount(post.comments)} comments` : 'Comments'}
          </Text>
          <Pressable style={styles.closeBtn} onPress={close} hitSlop={8}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <FlatList
            data={list}
            keyExtractor={(item, i) => `${item.username}-${i}-${item.time}`}
            contentContainerStyle={styles.listContent}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarLetter}>{item.username[0]?.toUpperCase()}</Text>
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowUser}>@{item.username}</Text>
                  <Text style={styles.rowText}>{item.text}</Text>
                  <Text style={styles.rowTime}>{item.time}</Text>
                </View>
              </View>
            )}
          />

          <View style={styles.cbox}>
            <TextInput
              style={styles.input}
              placeholder="Add a comment…"
              placeholderTextColor={colors.textFaint}
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={submit}
              returnKeyType="send"
              maxLength={200}
            />
            <Pressable
              style={styles.postBtn}
              onPress={submit}
              accessibilityRole="button"
              accessibilityLabel="Post comment"
            >
              <Text style={styles.postBtnText}>Post</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  flex: { flex: 1 },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  drawer: {
    marginTop: 'auto',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    height: '72%',
    backgroundColor: colors.bgSoft,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: colors.text,
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 10,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  rowBody: {
    flex: 1,
  },
  rowUser: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  rowText: {
    color: colors.text,
    fontSize: 13.5,
    lineHeight: 19,
    marginTop: 2,
    marginBottom: 3,
  },
  rowTime: {
    color: colors.textFaint,
    fontSize: 11,
  },
  cbox: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    backgroundColor: colors.bgSoft,
  },
  input: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.placeholder,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: colors.text,
    fontSize: 14,
  },
  postBtn: {
    borderRadius: radius.pill,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  postBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  });
}
