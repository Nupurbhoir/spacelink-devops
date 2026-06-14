resource "aws_ecr_repository" "spacelink_app" {
  name                 = "spacelink-app"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Environment = var.environment
    Project     = "SpaceLink"
  }
}
