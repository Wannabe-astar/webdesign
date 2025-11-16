import React from 'react';
import Card from '../components/Card';

const TimeLimitSettings = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        사용 시간 제한 설정
      </h1>
      <Card>
        <p className="text-gray-600">
          일일/주간 앱 사용 시간을 설정하고 관리합니다.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Phase 3에서 구현 예정
        </p>
      </Card>
    </div>
  );
};

export default TimeLimitSettings;
