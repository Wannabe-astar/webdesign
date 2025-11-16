import React from 'react';
import Card from '../components/Card';

const HealthReports = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        건강 분석 리포트
      </h1>
      <Card>
        <p className="text-gray-600">
          스마트폰 사용 패턴을 분석하고 건강한 디지털 습관을 제안합니다.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Phase 3에서 구현 예정
        </p>
      </Card>
    </div>
  );
};

export default HealthReports;
