---
applyTo: "**/*.tf,**/*.tfvars,**/terraform/**"
---

# Terraform Conventions

- Always run `terraform fmt` and `terraform validate` before proposing changes
- Run `tflint` and `tfsec` for lint and security checks when available
- Prefer modular structure: separate modules for reusable infrastructure components
- Tag all resources with at minimum: project, environment, owner
- Use remote state backend (e.g., S3 + DynamoDB locking, or Terraform Cloud)
- Use `.tfvars` for environment-specific values; never commit secrets or credentials
- Never run `terraform apply` without explicit user approval
- Summarize `terraform plan` output for the user before any apply step

See `docs/development-guidelines.md` for the full approval gate policy.
