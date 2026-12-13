
# Allow GitHub Actions IAM role to access EKS
resource "aws_eks_access_entry" "github_actions" {
  cluster_name  = aws_eks_cluster.main.name
  principal_arn = "arn:aws:iam::694463833401:role/github-actions-ecr-push-role"
  type          = "STANDARD"
}

# Grant namespace-scoped Kubernetes deployment permissions
resource "aws_eks_access_policy_association" "github_actions" {
  cluster_name  = aws_eks_cluster.main.name
  principal_arn = aws_eks_access_entry.github_actions.principal_arn
  policy_arn    = "arn:aws:eks::aws:cluster-access-policy/AmazonEKSAdminPolicy"

  access_scope {
    type       = "namespace"
    namespaces = ["default"]
  }
}

# Allow GitHub Actions to retrieve EKS cluster details
resource "aws_iam_role_policy" "github_actions_eks_describe" {
  name = "GitHubActionsEKSDescribe"
  role = "github-actions-ecr-push-role"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Action = [
        "eks:DescribeCluster"
      ]
      Resource = "arn:aws:eks:ap-south-1:694463833401:cluster/aws-3tier-eks"
    }]
  })
}