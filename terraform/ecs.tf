# Keep cluster reference (prevents deletion)
resource "aws_ecs_cluster" "main" {
  name = "tech-challenge-cluster"
}
