import { useRouter } from 'expo-router';
import React from 'react';

import { Cover } from '@/components/cover';
import {
  Button,
  FocusAwareStatusBar,
  SafeAreaView,
  Text,
  View,
} from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
export default function Onboarding() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();
  return (
    <View className="flex h-full items-center  justify-center">
      <FocusAwareStatusBar />
      <View className="w-full flex-1">
        <Cover />
      </View>
      <View className="justify-end ">
        <Text className="my-3 text-center text-5xl font-bold">
          Mind Mirror
        </Text>
        <Text className="mb-2 text-center text-lg text-gray-600">
          Reflect on your thoughts, discover your mind
        </Text>

        <Text className="my-1 pt-6 text-left text-lg">
          🧠 Self-reflection & mindfulness{' '}
        </Text>
        <Text className="my-1 text-left text-lg">
          📝 Journal your thoughts & emotions
        </Text>
        <Text className="my-1 text-left text-lg">
          🎯 Track your mental well-being
        </Text>
        <Text className="my-1 text-left text-lg">
          🌟 Discover patterns in your thinking
        </Text>
      </View>
      <SafeAreaView className="mt-6">
        <Button
          label="Let's Get Started "
          onPress={() => {
            setIsFirstTime(false);
            router.replace('/login');
          }}
        />
      </SafeAreaView>
    </View>
  );
}
