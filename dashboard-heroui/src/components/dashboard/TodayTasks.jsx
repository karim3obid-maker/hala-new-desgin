import {Link} from 'react-router';
import {Icon} from '../ui/Icon';
import {AnimatedNumber} from '../ui/AnimatedNumber';

// Design examples only. These counts are independent of all snapshot metrics.
const exampleTasks=[
  {id:'incomplete',title:'طلبات درافت',count:6,icon:'edit',action:'فتح الدرافت',path:'/orders/drafts'},
  {id:'delivery',title:'شحنات تحتاج متابعة',count:4,icon:'truck',action:'متابعة الشحنات',path:'/shipments?status=failed'},
  {id:'followup',title:'طلبات مؤجلة',count:3,icon:'clock',action:'عرض المؤجل',path:'/orders?status=deferred'},
  {id:'stock',title:'منتجات مخزونها منخفض',count:2,icon:'package',action:'مراجعة المخزون',path:'/products?sort=stock-asc'},
];

export function TodayTasks(){
  return <section id="today-tasks" className="task-workspace" aria-labelledby="today-tasks-title">
    <header className="task-workspace-heading"><div><h2 id="today-tasks-title">مهام اليوم</h2><p>ابدأ بالحالات التي تحتاج تدخلك</p></div><span className="today-tasks-demo"><Icon name="info"/>أعداد توضيحية</span></header>
    <div className="task-workspace-list">{exampleTasks.map(task=><Link key={task.id} className="task-workspace-link" to={task.path} aria-label={task.action}>
      <span className="task-workspace-icon"><Icon name={task.icon}/></span>
      <span className="task-workspace-copy"><span>{task.title}</span><span className="task-workspace-action">{task.action}<Icon name="chevron-left"/></span></span>
      <bdi dir="ltr"><AnimatedNumber value={task.count}/></bdi>
    </Link>)}</div>
  </section>;
}
