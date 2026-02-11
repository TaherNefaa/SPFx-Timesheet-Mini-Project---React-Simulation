import React from 'react';
import styles from './ReportSummary.module.scss';
import { IReportSummaryProps } from './IReportSummaryProps';

const ReportSummary: React.FC<IReportSummaryProps> = (props) => {
    return (
        <div className={styles.reportSummary}>
            <h3>Report Summary</h3>
             <p>Total heures : {props.entries.reduce((sum, e) => sum + e.hours, 0)}</p>
        </div>
    );
};

export default ReportSummary;
