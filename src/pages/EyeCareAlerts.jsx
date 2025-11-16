import React from 'react';
import Card from '../components/Card';

const EyeCareAlerts = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        눈 건강 보호 알림
      </h1>
      <Card>
        <p className="text-gray-600">
          일정 시간 사용 후 눈의 피로 방지를 위한 휴식 알림과 눈 운동 가이드를 제공합니다.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Phase 3에서 구현 예정
        </p>
      </Card>
    </div>
  );
};

export default EyeCareAlerts;
