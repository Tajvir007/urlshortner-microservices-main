import http from 'k6/http';
import { sleep } from 'k6';

export let options = { stages: [{ duration: '5m', target: 50 }] };

export default function () {
  http.get('http://<minikube_node_ip>/');
  sleep(1);
}
