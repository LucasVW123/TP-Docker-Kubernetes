# TP Docker & Kubernetes

## Partie 1 — Docker

### Build et lancement

```bash
# Build de l'image
docker build -t helloworld:1.0 .

# Lancer le conteneur avec mapping de port
docker run -d -p 3000:3000 --name helloworld helloworld:1.0

# Vérification
curl http://localhost:3000
# → Hello World! Running in production on port 3000
```

## Partie 2 — Kubernetes (Minikube)

### Démarrage du cluster

```bash
minikube start
# Charger l'image locale dans Minikube
minikube image load helloworld:1.0
```

### Déploiement des ressources

```bash
# ConfigMap et Secret (à appliquer en premier)
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml

# PVC
kubectl apply -f k8s/pvc.yaml

# Pod standalone
kubectl apply -f k8s/pod.yaml

# Deployment (2 réplicas initial, puis passage à 3)
kubectl apply -f k8s/deployment.yaml

# Services
kubectl apply -f k8s/services.yaml
```

### Vérifications

```bash
# État des pods
kubectl get pods -n default

# État général du cluster
kubectl get all -A

# Scale manuel à 3 réplicas (déjà dans le YAML final)
kubectl scale deployment helloworld-deployment --replicas=3

# Accès via NodePort
minikube service helloworld-nodeport --url
curl $(minikube service helloworld-nodeport --url)
# → Hello World! Running in staging on port 3000

# Vérifier les variables d'environnement dans un pod
kubectl exec -it $(kubectl get pod -l app=helloworld -o jsonpath='{.items[0].metadata.name}') -- env | grep -E "PORT|ENV_NAME|LOGIN"
```

## Partie 3 — Configuration & Stockage

- **ConfigMap** (`k8s/configmap.yaml`) : expose `PORT=3000` et `ENV_NAME=staging` comme variables d'environnement dans les pods.
- **Secret** (`k8s/secret.yaml`) : contient des identifiants fictifs (`LOGIN=admin`, `PASSWORD=s3cr3tpassword`) encodés en base64.
- **PVC** (`k8s/pvc.yaml`) : volume de 1Gi monté dans `/data` des pods via le Deployment.

## Structure du repo

```
.
├── Dockerfile
├── app.js
├── README.md
└── k8s/
    ├── pod.yaml
    ├── deployment.yaml
    ├── services.yaml
    ├── configmap.yaml
    ├── secret.yaml
    └── pvc.yaml
```
