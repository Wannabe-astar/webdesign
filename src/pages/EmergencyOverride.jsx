import React from 'react';
import Card from '../components/Card';

const EmergencyOverride = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        긴급상황 해제
      </h1>
      <Card>
        <p className="text-gray-600">
          응급 상황 시 사용 제한을 일시적으로 해제하고 긴급 연락처에 접근합니다.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Phase 3에서 구현 예정
        </p>
      </Card>
    </div>
  );
};

export default EmergencyOverride;
